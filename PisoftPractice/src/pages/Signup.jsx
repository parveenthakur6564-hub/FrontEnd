import React, { useState } from 'react';
import Header from '../Component/Header';
import Footer from '../Component/Footer';
import { Button, Checkbox, Form, Input, Card, Typography, message } from 'antd';
import axios from 'axios';
import bg1 from "../assets/Images/uber2.jpg";

const { Title } = Typography;

const Signup = () => {
  const [loading, setLoading] = useState(false);

  const onFinish = async (values) => {
  setLoading(true);
  try {
    const response = await axios.post("http://localhost:8080/auth/signUp", values);

    console.log("Response from backend:", response.data);

    message.success(`Signup successful! Welcome ${response.data.name || values.name}`);
  } 
  catch (error) {
    console.error("Signup Error:", error);
    message.error(error.response?.data?.message || "Signup failed");
  } 
  finally {
    setLoading(false);
  }
};

  return (
    <>
      <Header />

      <div
        style={{
          height: '100vh',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          backgroundImage: `url(${bg1})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <Card
          style={{
            width: 380,
            padding: 20,
            boxShadow: '0 6px 20px rgba(0,0,0,0.1)',
            borderRadius: 12,
            background: 'rgba(255,255,255,0.85)'
          }}
        >
          <Title level={3} style={{ textAlign: 'center' }}>Signup</Title>

          <Form layout="vertical" onFinish={onFinish}>
            <Form.Item
              label="Name"
              name="name"
              rules={[{ required: true, message: 'Please enter your name' }]}
            >
              <Input size="large" />
            </Form.Item>

            <Form.Item
              label="Email"
              name="email"
              rules={[
                { required: true, message: 'Please enter your email' },
                { type: 'email', message: 'Enter a valid email' }
              ]}
            >
              <Input size="large" />
            </Form.Item>

            <Form.Item
              label="Password"
              name="password"
              rules={[{ required: true, message: 'Please enter your password' }]}
            >
              <Input.Password size="large" />
            </Form.Item>

            <Form.Item name="remember" valuePropName="checked">
              <Checkbox>Remember me</Checkbox>
            </Form.Item>

            <Button type="primary" htmlType="submit" block size="large" loading={loading}>
              Signup
            </Button>
          </Form>
        </Card>
      </div>

      <Footer />
    </>
  );
};

export default Signup;
