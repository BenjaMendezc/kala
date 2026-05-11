import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Descriptions, Spin, Result, Button, Avatar, Typography } from 'antd';
import { ArrowLeftOutlined, EditOutlined } from '@ant-design/icons';
import { useUser } from '../hooks/useUsers';

const { Title } = Typography;

const UserDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const userId = parseInt(id || '0', 10);

  const { data: user, isLoading, isError } = useUser(userId);

  if (isLoading) {
    return (
      <div style={{ textAlign: 'center', padding: '50px 0' }}>
        <Spin size="large" />
      </div>
    );
  }

  if (isError || !user) {
    return (
      <Result
        status="404"
        title="User Not Found"
        subTitle="Sorry, the user you requested does not exist or an error occurred."
        extra={<Button type="primary" onClick={() => navigate('/users')}>Back to Users</Button>}
      />
    );
  }

  return (
    <div>
      <div className="page-header">
        <Button icon={<ArrowLeftOutlined />} onClick={() => navigate('/users')}>
          Back to List
        </Button>
        <Button type="primary" icon={<EditOutlined />} onClick={() => navigate(`/users/${user.id}/edit`)}>
          Edit User
        </Button>
      </div>
      
      <Card>
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: 24, gap: 16 }}>
          <Avatar size={80} src={user.image} />
          <Title level={3} style={{ margin: 0 }}>
            {user.firstName} {user.lastName} {user.maidenName && `(${user.maidenName})`}
          </Title>
        </div>

        <Descriptions bordered column={{ xxl: 3, xl: 3, lg: 2, md: 1, sm: 1, xs: 1 }}>
          <Descriptions.Item label="Email">{user.email}</Descriptions.Item>
          <Descriptions.Item label="Phone">{user.phone}</Descriptions.Item>
          <Descriptions.Item label="Username">{user.username}</Descriptions.Item>
          
          <Descriptions.Item label="Age">{user.age}</Descriptions.Item>
          <Descriptions.Item label="Gender">{user.gender}</Descriptions.Item>
          <Descriptions.Item label="Birth Date">{user.birthDate}</Descriptions.Item>

          <Descriptions.Item label="Blood Group">{user.bloodGroup}</Descriptions.Item>
          <Descriptions.Item label="Height">{user.height} cm</Descriptions.Item>
          <Descriptions.Item label="Weight">{user.weight} kg</Descriptions.Item>

          <Descriptions.Item label="Company">{user.company?.name}</Descriptions.Item>
          <Descriptions.Item label="Department">{user.company?.department}</Descriptions.Item>
          <Descriptions.Item label="Job Title">{user.company?.title}</Descriptions.Item>
        </Descriptions>
      </Card>
    </div>
  );
};

export default UserDetailPage;
