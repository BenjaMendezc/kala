import React from 'react';
import { Layout, Menu, Typography } from 'antd';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { UserOutlined } from '@ant-design/icons';

const { Header, Content, Footer } = Layout;
const { Title } = Typography;

const App: React.FC = () => {
  const location = useLocation();

  return (
    <Layout className="app-layout">
      <Header className="app-header">
        <div className="logo">
          <Title level={3} style={{ color: 'white', margin: 0, lineHeight: 'inherit' }}>
            Kala Users
          </Title>
        </div>
        <Menu
          theme="dark"
          mode="horizontal"
          style={{ lineHeight: 'inherit', flex: 1, minWidth: 0 }}
          selectedKeys={[location.pathname.split('/')[1] || 'users']}
          items={[
            {
              key: 'users',
              icon: <UserOutlined />,
              label: <Link to="/users">Users List</Link>,
            },
          ]}
        />
      </Header>
      <Content className="app-content">
        <div className="content-container">
          <Outlet />
        </div>
      </Content>
      <Footer style={{ textAlign: 'center' }}>
        Kala Challenge ©{new Date().getFullYear()} Created with Ant Design
      </Footer>
    </Layout>
  );
};

export default App;
