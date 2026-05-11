import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Form, Input, InputNumber, Button, Card, Spin, Result, Typography } from 'antd';
import { ArrowLeftOutlined, SaveOutlined } from '@ant-design/icons';
import { useUser, useUpdateUser } from '../hooks/useUsers';

const { Title } = Typography;

const UserEditPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const userId = parseInt(id || '0', 10);
  const [form] = Form.useForm();

  const { data: user, isLoading, isError } = useUser(userId);
  const updateUserMutation = useUpdateUser();

  useEffect(() => {
    if (user) {
      form.setFieldsValue({
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        age: user.age,
        phone: user.phone,
      });
    }
  }, [user, form]);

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
        subTitle="Sorry, the user you want to edit does not exist."
        extra={<Button type="primary" onClick={() => navigate('/users')}>Back to Users</Button>}
      />
    );
  }

  const onFinish = (values: any) => {
    updateUserMutation.mutate(
      { id: userId, data: values },
      {
        onSuccess: () => {
          navigate(`/users/${userId}`);
        },
      }
    );
  };

  return (
    <div>
      <div className="page-header">
        <Button icon={<ArrowLeftOutlined />} onClick={() => navigate(`/users/${userId}`)}>
          Cancel
        </Button>
      </div>

      <Card style={{ maxWidth: 600, margin: '0 auto' }}>
        <Title level={3} style={{ marginBottom: 24, textAlign: 'center' }}>Edit User</Title>
        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          disabled={updateUserMutation.isPending}
        >
          <Form.Item
            name="firstName"
            label="First Name"
            rules={[
              { required: true, message: 'Please input the first name!' },
              { min: 2, message: 'First name must be at least 2 characters long.' }
            ]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="lastName"
            label="Last Name"
            rules={[
              { required: true, message: 'Please input the last name!' },
              { min: 2, message: 'Last name must be at least 2 characters long.' }
            ]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="email"
            label="Email"
            rules={[
              { required: true, message: 'Please input the email!' },
              { type: 'email', message: 'Please enter a valid email address!' }
            ]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="age"
            label="Age"
            rules={[
              { required: true, message: 'Please input the age!' },
              { type: 'number', min: 18, max: 120, message: 'Age must be between 18 and 120.' }
            ]}
          >
            <InputNumber style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item
            name="phone"
            label="Phone"
            rules={[
              { required: true, message: 'Please input the phone number!' }
            ]}
          >
            <Input />
          </Form.Item>

          <Form.Item style={{ marginTop: 32, marginBottom: 0, textAlign: 'right' }}>
            <Button
              type="primary"
              htmlType="submit"
              icon={<SaveOutlined />}
              loading={updateUserMutation.isPending}
            >
              Save Changes
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default UserEditPage;
