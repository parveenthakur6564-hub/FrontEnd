import React from 'react';
import Header from '../Component/Header';
import Footer from '../Component/Footer';
import { Button, Checkbox, Form, Input, Card, Typography } from 'antd';
import bg from "../assets/Images/uber2.jpg";

const { Title, Text } = Typography;

const Login = () => {

  const onFinish = (values) => {
    console.log("Form Values:", values);
    alert("Login Successful");
  };

  const onFinishFailed = (errorInfo) => {
    console.log("Form Submit Failed:", errorInfo);
  };

  return (
    <>
      
      <Header />

    
      <div
        style={{
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          backgroundImage: `url(${bg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          position: "relative",
        }}
      >
      
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(251, 242, 242, 0)",
          }}
        ></div>
 
        <Card
          style={{
            zIndex: 1,
            width: 380,
            padding: "40px 30px",
            borderRadius: 12,
            boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
            backgroundColor: "rgba(255,255,255,0.95)",
          }}
        >
          <Title level={3} style={{ textAlign: "center", marginBottom: 30 }}>
            Login
          </Title>

          <Form
            name="loginForm"
            layout="vertical"
            onFinish={onFinish}
            onFinishFailed={onFinishFailed}
            autoComplete="off"
          
          >
            <Form.Item
              label={<Text strong>Username</Text>}
              name="username"
              rules={[{ required: true, message: "Please enter your username!" }]}
            >
              <Input size="large" placeholder="Enter your username" style={{ borderRadius: 8 }} />
            </Form.Item>

            <Form.Item
              label={<Text strong>Password</Text>}
              name="password"
              rules={[{ required: true, message: "Please enter your password!" }]}
            >
              <Input.Password size="large" placeholder="Enter your password" style={{ borderRadius: 8 }} />
            </Form.Item>

            <Form.Item name="remember" valuePropName="checked">
              <Checkbox>Remember me</Checkbox>
            </Form.Item>

            <Button
              type="primary"
              htmlType="submit"
              size="large"
              block
              style={{
                borderRadius: 8,
                background: "linear-gradient(90deg, #ff4b2b, #ff416c)",
                border: "none",
                fontWeight: "bold",
                marginTop: 10,
              }}
            >
              Login
            </Button>
          </Form>
        </Card>
      </div>

     
      <Footer />
    </>
  );
};

export default Login;
