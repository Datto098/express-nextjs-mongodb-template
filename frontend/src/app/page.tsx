'use client';

import React, { useState, useEffect } from 'react';
import {
  RocketOutlined,
  ThunderboltOutlined,
  BlockOutlined,
  ApiOutlined,
  CheckCircleFilled,
  CloseCircleFilled,
  ArrowRightOutlined,
  GithubOutlined,
  LoadingOutlined
} from '@ant-design/icons';
import { Layout, Typography, Button, Space, Row, Col, Card, Tag, Badge } from 'antd';
import api from '@/lib/api';
import API_CONFIG from '@/configs/api.config';

const { Header, Content, Footer } = Layout;
const { Title, Paragraph, Text } = Typography;

export default function Home() {
  const [backendStatus, setBackendStatus] = useState<'loading' | 'connected' | 'error'>('loading');

  useEffect(() => {
    const checkBE = () => {
      api.get(API_CONFIG.ENDPOINTS.HEALTH)
        .then(() => setBackendStatus('connected'))
        .catch(() => setBackendStatus('error'));
    };
    checkBE();
    const interval = setInterval(checkBE, 10000); // Check every 10s
    return () => clearInterval(interval);
  }, []);

  const features = [
    {
      title: 'Turbocharged Backend',
      desc: 'Node.js & Express powering a robust, scalable server with MongoDB integration.',
      icon: <ThunderboltOutlined style={{ fontSize: 32, color: '#1677ff' }} />,
    },
    {
      title: 'Next-Gen Frontend',
      desc: 'Next.js App Router for top-tier performance, SEO, and developer experience.',
      icon: <RocketOutlined style={{ fontSize: 32, color: '#52c41a' }} />,
    },
    {
      title: 'Premium Design',
      desc: 'Clean & modern interface built on the foundations of Ant Design 5.x.',
      icon: <BlockOutlined style={{ fontSize: 32, color: '#722ed1' }} />,
    },
  ];

  return (
    <Layout className="landing-background" style={{ minHeight: '100vh', background: 'transparent' }}>
      <Header style={{ background: 'transparent', height: 80, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 5%' }}>
        <Title level={4} style={{ margin: 0 }}>Full-Stack Template</Title>
        <Space orientation="horizontal">
          {backendStatus === 'loading' && <Tag icon={<LoadingOutlined />} color="default">Checking BE...</Tag>}
          <Badge dot status={backendStatus === 'connected' ? 'success' : 'error'}>
            <div style={{ width: 40, height: 40, background: '#1677ff', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <ApiOutlined style={{ fontSize: 24, color: '#fff' }} />
            </div>
          </Badge>
          <Text strong style={{ fontSize: 20 }}>ANTGRAVITY TEMPLATE</Text>
        </Space>
      </Header>

      <Content style={{ padding: '40px 10%' }}>
        {/* Hero Section */}
        <div style={{ textAlign: 'center', marginBottom: 80, marginTop: 40 }}>
          <Title level={1} style={{ fontSize: '3.5rem', marginBottom: 0 }}>
            Modern <span className="hero-text-gradient">Full-Stack</span> Template
          </Title>
          <Title level={2} style={{ marginTop: 0, color: '#434343', fontWeight: 400 }}>
            Clean Code. Scalable Architecture. Premium Design.
          </Title>
          <Paragraph style={{ fontSize: '1.2rem', color: '#8c8c8c', maxWidth: 700, margin: '24px auto' }}>
            Jumpstart your enterprise application with Node.js Express, MongoDB, 
            and Next.js — all pre-configured with the best AI integration standards.
          </Paragraph>
          <Space size="large" style={{ marginTop: 24 }}>
            <Button type="primary" size="large" icon={<ArrowRightOutlined />} style={{ height: 48, borderRadius: 24, padding: '0 32px' }}>
              Start Coding
            </Button>
            <Button size="large" icon={<GithubOutlined />} style={{ height: 48, borderRadius: 24, padding: '0 32px' }}>
              Documentation
            </Button>
          </Space>
        </div>

        {/* Features Row */}
        <Row gutter={[32, 32]} justify="center">
          {features.map((f, i) => (
            <Col xs={24} sm={12} md={8} key={i}>
              <Card className="glass-card" style={{ height: '100%', borderRadius: 16 }}>
                <Space orientation="vertical" size="middle">
                  {f.icon}
                  <Title level={4} style={{ margin: 0 }}>{f.title}</Title>
                  <Text type="secondary">{f.desc}</Text>
                </Space>
              </Card>
            </Col>
          ))}
        </Row>
      </Content>

      <Footer style={{ textAlign: 'center', background: 'transparent', paddingBottom: 40 }}>
        <Space orientation="vertical" size="small">
          <Text type="secondary">Built with AntGravity AI standards and Ant Design</Text>
          <Text disabled>©{new Date().getFullYear()} Modern Full-Stack Template</Text>
        </Space>
      </Footer>
    </Layout>
  );
}
