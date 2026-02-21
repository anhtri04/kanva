export type ServiceCategory = 'Networking' | 'Computing' | 'Database';
export type ServiceType = 'container' | 'icon';

export interface ServiceDefinition {
  id: string;
  name: string;
  category: ServiceCategory;
  type: ServiceType;
  iconPath: string;
  description?: string;
  // Container-specific properties
  minWidth?: number;
  minHeight?: number;
  defaultWidth?: number;
  defaultHeight?: number;
  // Visual variants
  variant?: 'private' | 'public';
  // Default config values
  defaultConfig: Record<string, any>;
}

export const SERVICES: ServiceDefinition[] = [
  // Networking - Containers
  {
    id: 'vpc',
    name: 'VPC',
    category: 'Networking',
    type: 'container',
    iconPath: '../../assets/icons/vpc.svg',
    description: 'Virtual Private Cloud',
    minWidth: 400,
    minHeight: 300,
    defaultWidth: 600,
    defaultHeight: 400,
    defaultConfig: {
      name: 'my-vpc',
      cidr: '10.0.0.0/16',
    },
  },
  {
    id: 'availability-zone',
    name: 'Availability Zone',
    category: 'Networking',
    type: 'container',
    iconPath: '../../assets/icons/az.svg',
    description: 'Availability Zone',
    minWidth: 300,
    minHeight: 200,
    defaultWidth: 400,
    defaultHeight: 300,
    defaultConfig: {
      name: 'us-east-1a',
    },
  },
  {
    id: 'subnet-private',
    name: 'Private Subnet',
    category: 'Networking',
    type: 'container',
    iconPath: '../../assets/icons/subnet-private.svg',
    description: 'Private Subnet',
    minWidth: 200,
    minHeight: 150,
    defaultWidth: 300,
    defaultHeight: 200,
    variant: 'private',
    defaultConfig: {
      name: 'private-subnet',
      cidr: '10.0.1.0/24',
    },
  },
  {
    id: 'subnet-public',
    name: 'Public Subnet',
    category: 'Networking',
    type: 'container',
    iconPath: '../../assets/icons/subnet-public.svg',
    description: 'Public Subnet',
    minWidth: 200,
    minHeight: 150,
    defaultWidth: 300,
    defaultHeight: 200,
    variant: 'public',
    defaultConfig: {
      name: 'public-subnet',
      cidr: '10.0.2.0/24',
    },
  },
  {
    id: 'security-group',
    name: 'Security Group',
    category: 'Networking',
    type: 'container',
    iconPath: '../../assets/icons/security-group.svg',
    description: 'Security Group',
    minWidth: 150,
    minHeight: 100,
    defaultWidth: 200,
    defaultHeight: 150,
    defaultConfig: {
      name: 'sg-default',
      description: 'Default security group',
    },
  },
  // Networking - Icons
  {
    id: 'elb',
    name: 'Elastic Load Balancer',
    category: 'Networking',
    type: 'icon',
    iconPath: '../../assets/icons/elb.svg',
    description: 'Application/Network Load Balancer',
    defaultConfig: {
      name: 'my-alb',
      type: 'application',
    },
  },
  {
    id: 'cloudfront',
    name: 'CloudFront',
    category: 'Networking',
    type: 'icon',
    iconPath: '../../assets/icons/cloudfront.svg',
    description: 'Content Delivery Network',
    defaultConfig: {
      name: 'my-distribution',
    },
  },
  {
    id: 'route53',
    name: 'Route 53',
    category: 'Networking',
    type: 'icon',
    iconPath: '../../assets/icons/route53.svg',
    description: 'DNS and Domain Registration',
    defaultConfig: {
      name: 'my-domain.com',
    },
  },
  // Computing - Icons
  {
    id: 'ec2',
    name: 'EC2 Instance',
    category: 'Computing',
    type: 'icon',
    iconPath: '../../assets/icons/ec2.svg',
    description: 'Elastic Compute Cloud',
    defaultConfig: {
      name: 'my-ec2',
      instanceType: 't3.micro',
      ami: 'ami-12345678',
    },
  },
  {
    id: 'ecs',
    name: 'ECS',
    category: 'Computing',
    type: 'icon',
    iconPath: '../../assets/icons/ecs.svg',
    description: 'Elastic Container Service',
    defaultConfig: {
      name: 'my-cluster',
    },
  },
  {
    id: 'lambda',
    name: 'Lambda',
    category: 'Computing',
    type: 'icon',
    iconPath: '../../assets/icons/lambda.svg',
    description: 'Serverless Functions',
    defaultConfig: {
      name: 'my-function',
      runtime: 'nodejs18.x',
    },
  },
  // Database - Icons
  {
    id: 'rds',
    name: 'RDS',
    category: 'Database',
    type: 'icon',
    iconPath: '../../assets/icons/rds.svg',
    description: 'Relational Database Service',
    defaultConfig: {
      name: 'my-db',
      engine: 'mysql',
      instanceClass: 'db.t3.micro',
    },
  },
  {
    id: 'aurora',
    name: 'Aurora',
    category: 'Database',
    type: 'icon',
    iconPath: '../../assets/icons/aurora.svg',
    description: 'Amazon Aurora',
    defaultConfig: {
      name: 'my-aurora',
      engine: 'aurora-mysql',
    },
  },
  {
    id: 'dynamodb',
    name: 'DynamoDB',
    category: 'Database',
    type: 'icon',
    iconPath: '../../assets/icons/dynamodb.svg',
    description: 'NoSQL Database',
    defaultConfig: {
      name: 'my-table',
      billingMode: 'PAY_PER_REQUEST',
    },
  },
  {
    id: 'elasticache',
    name: 'ElastiCache',
    category: 'Database',
    type: 'icon',
    iconPath: '../../assets/icons/elasticache.svg',
    description: 'In-Memory Cache',
    defaultConfig: {
      name: 'my-cache',
      engine: 'redis',
    },
  },
  {
    id: 'documentdb',
    name: 'DocumentDB',
    category: 'Database',
    type: 'icon',
    iconPath: '../../assets/icons/documentdb.svg',
    description: 'MongoDB-compatible Database',
    defaultConfig: {
      name: 'my-docdb',
    },
  },
  {
    id: 'neptune',
    name: 'Neptune',
    category: 'Database',
    type: 'icon',
    iconPath: '../../assets/icons/neptune.svg',
    description: 'Graph Database',
    defaultConfig: {
      name: 'my-neptune',
    },
  },
];

export const getServicesByCategory = (category: ServiceCategory): ServiceDefinition[] => {
  return SERVICES.filter(s => s.category === category);
};

export const getServiceById = (id: string): ServiceDefinition | undefined => {
  return SERVICES.find(s => s.id === id);
};

export const CATEGORIES: ServiceCategory[] = ['Networking', 'Computing', 'Database'];
