import React from 'react';
import { Table, Input, Typography, Button, Space, Result } from 'antd';
import { SearchOutlined, EditOutlined, EyeOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useUsers, useSearchUsers } from '../hooks/useUsers';
import { useDebounce } from '../hooks/useDebounce';
import { User } from '../types/user';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { setSearchTerm, setPagination } from '../store/uiSlice';

const { Title } = Typography;

const UsersPage: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const searchTerm = useAppSelector((state) => state.ui.searchTerm);
  const currentPage = useAppSelector((state) => state.ui.currentPage);
  const pageSize = useAppSelector((state) => state.ui.pageSize);
  
  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  const limit = pageSize;
  const skip = (currentPage - 1) * pageSize;

  const { data: listData, isLoading: isLoadingList, isError: isErrorList } = useUsers(limit, skip);
  const { data: searchData, isLoading: isLoadingSearch, isError: isErrorSearch } = useSearchUsers(debouncedSearchTerm);

  const isSearching = debouncedSearchTerm.length > 0;
  
  const currentData = isSearching ? searchData : listData;
  const isLoading = isSearching ? isLoadingSearch : isLoadingList;
  const isError = isSearching ? isErrorSearch : isErrorList;

  if (isError) {
    return (
      <Result
        status="500"
        title="Error fetching users"
        subTitle="Sorry, something went wrong while loading the users."
      />
    );
  }

  const columns = [
    {
      title: 'Name',
      key: 'name',
      render: (_: any, record: User) => (
        <span>{record.firstName} {record.lastName}</span>
      ),
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: 'Age',
      dataIndex: 'age',
      key: 'age',
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_: any, record: User) => (
        <Space size="middle">
          <Button 
            type="primary" 
            icon={<EyeOutlined />} 
            onClick={() => navigate(`/users/${record.id}`)}
          >
            View
          </Button>
          <Button 
            icon={<EditOutlined />} 
            onClick={() => navigate(`/users/${record.id}/edit`)}
          >
            Edit
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <div className="page-header">
        <Title level={2} style={{ margin: 0 }}>Users Directory</Title>
        <Input
          placeholder="Search users by name..."
          prefix={<SearchOutlined />}
          value={searchTerm}
          onChange={(e) => dispatch(setSearchTerm(e.target.value))}
          style={{ width: 300 }}
          allowClear
        />
      </div>

      <Table
        columns={columns}
        dataSource={currentData?.users || []}
        rowKey="id"
        loading={isLoading}
        pagination={{
          current: currentPage,
          pageSize: pageSize,
          total: currentData?.total || 0,
          showSizeChanger: true,
          pageSizeOptions: ['10', '30', '50', '100'],
          onChange: (page, size) => {
            dispatch(setPagination({ current: page, pageSize: size }));
          },
        }}
      />
    </div>
  );
};

export default UsersPage;
