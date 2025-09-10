"use client";

import React from 'react';
import { Form, Input, DatePicker, Radio, Select, Button } from 'antd';

const { Option } = Select;

export default function StudentRegistration() {
  const [form] = Form.useForm();

  const handleSubmit = (values) => {
    console.log('Form Data:', values);
  };

  return (
    <Form form={form} layout="vertical" onFinish={handleSubmit} style={{ maxWidth: 500, margin: '0 auto', padding: 24, background: '#f9f9f9', borderRadius: 8, boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
      <Form.Item
        label="Full Name"
        name="fullName"
        rules={[{ required: true, message: 'Please enter your full name!' }]}
      >
        <Input placeholder="Enter your full name" />
      </Form.Item>

      <Form.Item
        label="Email"
        name="email"
        rules={[{ required: true, message: 'Please enter your email!' }, { type: 'email', message: 'Invalid email format!' }]}
      >
        <Input type="email" placeholder="Enter your email" />
      </Form.Item>

      <Form.Item
        label="Date of Birth"
        name="dateOfBirth"
        rules={[{ required: true, message: 'Please select your date of birth' }]}
      >
        <DatePicker style={{ width: '100%' }} />
      </Form.Item>

      <Form.Item
        label="Gender"
        name="gender"
        rules={[{ required: true, message: 'Please select your gender' }]}
      >
        <Radio.Group>
          <Radio value="Male">Male</Radio>
          <Radio value="Female">Female</Radio>
        </Radio.Group>
      </Form.Item>

      <Form.Item
        label="Grade"
        name="grade"
        rules={[{ required: true, message: 'Please select your grade' }]}
      >
        <Select placeholder="Select your grade">
          <Option value="X">X</Option>
          <Option value="XI">XI</Option>
          <Option value="XII">XII</Option>
        </Select>
      </Form.Item>

      <Form.Item
        label="Extracurricular Activity"
        name="extracurricularActivity"
        rules={[{ required: true, message: 'Please select an extracurricular' }]}
      >
        <Select placeholder="Select an extracurricular">
          <Option value="Basketball">Basketball</Option>
          <Option value="Futsal">Futsal</Option>
          <Option value="Music">Music</Option>
          <Option value="Flag Raising Team">Flag Raising Team</Option>
        </Select>
      </Form.Item>

      <Form.Item>
        <Button type="primary" htmlType="submit" block>
          Regist
        </Button>
      </Form.Item>
    </Form>
  );
};