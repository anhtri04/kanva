export type ServiceCategory = 'Networking' | 'Computing' | 'Database' | 'Storage' | 'Security' | 'Messaging' | 'DevTools' | 'Monitoring' | 'AIML';
export type ServiceType = 'container' | 'icon';

export interface ServiceDefinition {
  id: string;
  name: string;
  category: ServiceCategory;
  type: ServiceType;
  iconPath: string;
  isometricIconPath: string;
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
    isometricIconPath: '../../assets/icons/vpc.svg',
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
    isometricIconPath: '../../assets/icons/az.svg',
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
    isometricIconPath: '../../assets/icons/subnet-private.svg',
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
    isometricIconPath: '../../assets/icons/subnet-public.svg',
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
    isometricIconPath: '../../assets/icons/security-group.svg',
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
    isometricIconPath: '../../assets/icons/load-balancer-isometric.svg',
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
    isometricIconPath: '../../assets/icons/cloudfront-isometric.svg',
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
    isometricIconPath: '../../assets/icons/route53-isometric.svg',
    description: 'DNS and Domain Registration',
    defaultConfig: {
      name: 'my-domain.com',
    },
  },
  {
    id: 'internet-gateway',
    name: 'Internet Gateway',
    category: 'Networking',
    type: 'icon',
    iconPath: '../../assets/icons/internet-gateway.svg',
    isometricIconPath: '../../assets/icons/internet-gateway-isometric.svg',
    description: 'VPC Internet Gateway',
    defaultConfig: {
      name: 'my-igw',
    },
  },
  {
    id: 'api-gateway',
    name: 'API Gateway',
    category: 'Networking',
    type: 'icon',
    iconPath: '../../assets/icons/api-gateway.svg',
    isometricIconPath: '../../assets/icons/api-gateway-isometric.svg',
    description: 'RESTful API Management',
    defaultConfig: {
      name: 'my-api',
    },
  },
  {
    id: 'global-accelerator',
    name: 'Global Accelerator',
    category: 'Networking',
    type: 'icon',
    iconPath: '../../assets/icons/global-accelerator.svg',
    isometricIconPath: '../../assets/icons/global-accelerator-isometric.svg',
    description: 'Global Network Accelerator',
    defaultConfig: {
      name: 'my-accelerator',
    },
  },
  {
    id: 'transit-gateway',
    name: 'Transit Gateway',
    category: 'Networking',
    type: 'icon',
    iconPath: '../../assets/icons/transit-gateway.svg',
    isometricIconPath: '../../assets/icons/transit-gateway-isometric.svg',
    description: 'VPC Transit Gateway',
    defaultConfig: {
      name: 'my-tgw',
    },
  },
  // Computing - Icons
  {
    id: 'ec2',
    name: 'EC2 Instance',
    category: 'Computing',
    type: 'icon',
    iconPath: '../../assets/icons/ec2.svg',
    isometricIconPath: '../../assets/icons/ec2-isometric.svg',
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
    isometricIconPath: '../../assets/icons/ecs-isometric.svg',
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
    isometricIconPath: '../../assets/icons/lambda-isometric.svg',
    description: 'Serverless Functions',
    defaultConfig: {
      name: 'my-function',
      runtime: 'nodejs18.x',
    },
  },
  {
    id: 'eks',
    name: 'EKS',
    category: 'Computing',
    type: 'icon',
    iconPath: '../../assets/icons/eks.svg',
    isometricIconPath: '../../assets/icons/eks-isometric.svg',
    description: 'Elastic Kubernetes Service',
    defaultConfig: {
      name: 'my-cluster',
    },
  },
  {
    id: 'fargate',
    name: 'Fargate',
    category: 'Computing',
    type: 'icon',
    iconPath: '../../assets/icons/fargate.svg',
    isometricIconPath: '../../assets/icons/fargate-isometric.svg',
    description: 'Serverless Containers',
    defaultConfig: {
      name: 'my-fargate',
    },
  },
  {
    id: 'beanstalk',
    name: 'Elastic Beanstalk',
    category: 'Computing',
    type: 'icon',
    iconPath: '../../assets/icons/beanstalk.svg',
    isometricIconPath: '../../assets/icons/beanstalk-isometric.svg',
    description: 'Application Platform',
    defaultConfig: {
      name: 'my-app',
    },
  },
  // Storage - Icons
  {
    id: 's3',
    name: 'S3',
    category: 'Storage',
    type: 'icon',
    iconPath: '../../assets/icons/s3.svg',
    isometricIconPath: '../../assets/icons/s3-isometric.svg',
    description: 'Simple Storage Service',
    defaultConfig: {
      name: 'my-bucket',
    },
  },
  {
    id: 'ebs',
    name: 'EBS',
    category: 'Storage',
    type: 'icon',
    iconPath: '../../assets/icons/ebs.svg',
    isometricIconPath: '../../assets/icons/ebs-isometric.svg',
    description: 'Elastic Block Store',
    defaultConfig: {
      name: 'my-volume',
    },
  },
  {
    id: 'efs',
    name: 'EFS',
    category: 'Storage',
    type: 'icon',
    iconPath: '../../assets/icons/efs.svg',
    isometricIconPath: '../../assets/icons/efs-isometric.svg',
    description: 'Elastic File System',
    defaultConfig: {
      name: 'my-efs',
    },
  },
  {
    id: 'glacier',
    name: 'Glacier',
    category: 'Storage',
    type: 'icon',
    iconPath: '../../assets/icons/glacier.svg',
    isometricIconPath: '../../assets/icons/glacier-isometric.svg',
    description: 'Archive Storage',
    defaultConfig: {
      name: 'my-vault',
    },
  },
  {
    id: 'backup',
    name: 'Backup',
    category: 'Storage',
    type: 'icon',
    iconPath: '../../assets/icons/backup.svg',
    isometricIconPath: '../../assets/icons/backup-isometric.svg',
    description: 'AWS Backup',
    defaultConfig: {
      name: 'my-backup',
    },
  },
  // Database - Icons
  {
    id: 'rds',
    name: 'RDS',
    category: 'Database',
    type: 'icon',
    iconPath: '../../assets/icons/rds.svg',
    isometricIconPath: '../../assets/icons/rds-isometric.svg',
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
    isometricIconPath: '../../assets/icons/aurora-isometric.svg',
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
    isometricIconPath: '../../assets/icons/dynamodb-isometric.svg',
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
    isometricIconPath: '../../assets/icons/elasticache-isometric.svg',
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
    isometricIconPath: '../../assets/icons/documentdb.svg',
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
    isometricIconPath: '../../assets/icons/neptune-isometric.svg',
    description: 'Graph Database',
    defaultConfig: {
      name: 'my-neptune',
    },
  },
  {
    id: 'redshift',
    name: 'Redshift',
    category: 'Database',
    type: 'icon',
    iconPath: '../../assets/icons/redshift.svg',
    isometricIconPath: '../../assets/icons/redshift-isometric.svg',
    description: 'Data Warehouse',
    defaultConfig: {
      name: 'my-cluster',
    },
  },
  {
    id: 'timestream',
    name: 'Timestream',
    category: 'Database',
    type: 'icon',
    iconPath: '../../assets/icons/timestream.svg',
    isometricIconPath: '../../assets/icons/timestream-isometric.svg',
    description: 'Time Series Database',
    defaultConfig: {
      name: 'my-db',
    },
  },
  // Security - Icons
  {
    id: 'iam',
    name: 'IAM',
    category: 'Security',
    type: 'icon',
    iconPath: '../../assets/icons/iam.svg',
    isometricIconPath: '../../assets/icons/iam-isometric.svg',
    description: 'Identity and Access Management',
    defaultConfig: {
      name: 'my-role',
    },
  },
  {
    id: 'kms',
    name: 'KMS',
    category: 'Security',
    type: 'icon',
    iconPath: '../../assets/icons/kms.svg',
    isometricIconPath: '../../assets/icons/kms-isometric.svg',
    description: 'Key Management Service',
    defaultConfig: {
      name: 'my-key',
    },
  },
  {
    id: 'waf',
    name: 'WAF',
    category: 'Security',
    type: 'icon',
    iconPath: '../../assets/icons/waf.svg',
    isometricIconPath: '../../assets/icons/waf-isometric.svg',
    description: 'Web Application Firewall',
    defaultConfig: {
      name: 'my-waf',
    },
  },
  {
    id: 'secrets-manager',
    name: 'Secrets Manager',
    category: 'Security',
    type: 'icon',
    iconPath: '../../assets/icons/secrets-manager.svg',
    isometricIconPath: '../../assets/icons/secrets-manager-isometric.svg',
    description: 'Secrets Management',
    defaultConfig: {
      name: 'my-secret',
    },
  },
  {
    id: 'guardduty',
    name: 'GuardDuty',
    category: 'Security',
    type: 'icon',
    iconPath: '../../assets/icons/guardduty.svg',
    isometricIconPath: '../../assets/icons/guardduty-isometric.svg',
    description: 'Threat Detection',
    defaultConfig: {
      name: 'my-detector',
    },
  },
  // Messaging - Icons
  {
    id: 'sqs',
    name: 'SQS',
    category: 'Messaging',
    type: 'icon',
    iconPath: '../../assets/icons/sqs.svg',
    isometricIconPath: '../../assets/icons/sqs-isometric.svg',
    description: 'Simple Queue Service',
    defaultConfig: {
      name: 'my-queue',
    },
  },
  {
    id: 'sns',
    name: 'SNS',
    category: 'Messaging',
    type: 'icon',
    iconPath: '../../assets/icons/sns.svg',
    isometricIconPath: '../../assets/icons/sns-isometric.svg',
    description: 'Simple Notification Service',
    defaultConfig: {
      name: 'my-topic',
    },
  },
  {
    id: 'eventbridge',
    name: 'EventBridge',
    category: 'Messaging',
    type: 'icon',
    iconPath: '../../assets/icons/eventbridge.svg',
    isometricIconPath: '../../assets/icons/eventbridge-isometric.svg',
    description: 'Event Bus',
    defaultConfig: {
      name: 'my-bus',
    },
  },
  {
    id: 'step-functions',
    name: 'Step Functions',
    category: 'Messaging',
    type: 'icon',
    iconPath: '../../assets/icons/step-functions.svg',
    isometricIconPath: '../../assets/icons/step-functions-isometric.svg',
    description: 'Workflow Orchestration',
    defaultConfig: {
      name: 'my-state-machine',
    },
  },
  {
    id: 'kinesis',
    name: 'Kinesis',
    category: 'Messaging',
    type: 'icon',
    iconPath: '../../assets/icons/kinesis.svg',
    isometricIconPath: '../../assets/icons/kinesis-isometric.svg',
    description: 'Data Streaming',
    defaultConfig: {
      name: 'my-stream',
    },
  },
  // DevTools - Icons
  {
    id: 'codepipeline',
    name: 'CodePipeline',
    category: 'DevTools',
    type: 'icon',
    iconPath: '../../assets/icons/codepipeline.svg',
    isometricIconPath: '../../assets/icons/codepipeline-isometric.svg',
    description: 'CI/CD Pipeline',
    defaultConfig: {
      name: 'my-pipeline',
    },
  },
  {
    id: 'codebuild',
    name: 'CodeBuild',
    category: 'DevTools',
    type: 'icon',
    iconPath: '../../assets/icons/codebuild.svg',
    isometricIconPath: '../../assets/icons/codebuild-isometric.svg',
    description: 'Build Service',
    defaultConfig: {
      name: 'my-project',
    },
  },
  {
    id: 'codedeploy',
    name: 'CodeDeploy',
    category: 'DevTools',
    type: 'icon',
    iconPath: '../../assets/icons/codedeploy.svg',
    isometricIconPath: '../../assets/icons/codedeploy-isometric.svg',
    description: 'Deployment Service',
    defaultConfig: {
      name: 'my-app',
    },
  },
  {
    id: 'cloudformation',
    name: 'CloudFormation',
    category: 'DevTools',
    type: 'icon',
    iconPath: '../../assets/icons/cloudformation.svg',
    isometricIconPath: '../../assets/icons/cloudformation-isometric.svg',
    description: 'Infrastructure as Code',
    defaultConfig: {
      name: 'my-stack',
    },
  },
  // Monitoring - Icons
  {
    id: 'cloudwatch',
    name: 'CloudWatch',
    category: 'Monitoring',
    type: 'icon',
    iconPath: '../../assets/icons/cloudwatch.svg',
    isometricIconPath: '../../assets/icons/cloudwatch-isometric.svg',
    description: 'Monitoring and Observability',
    defaultConfig: {
      name: 'my-dashboard',
    },
  },
  {
    id: 'cloudtrail',
    name: 'CloudTrail',
    category: 'Monitoring',
    type: 'icon',
    iconPath: '../../assets/icons/cloudtrail.svg',
    isometricIconPath: '../../assets/icons/cloudtrail-isometric.svg',
    description: 'Audit Logging',
    defaultConfig: {
      name: 'my-trail',
    },
  },
  {
    id: 'trusted-advisor',
    name: 'Trusted Advisor',
    category: 'Monitoring',
    type: 'icon',
    iconPath: '../../assets/icons/trusted-advisor.svg',
    isometricIconPath: '../../assets/icons/trusted-advisor-isometric.svg',
    description: 'Best Practices',
    defaultConfig: {
      name: 'my-checks',
    },
  },
  {
    id: 'cost-explorer',
    name: 'Cost Explorer',
    category: 'Monitoring',
    type: 'icon',
    iconPath: '../../assets/icons/cost-explorer.svg',
    isometricIconPath: '../../assets/icons/cost-explorer-isometric.svg',
    description: 'Cost Analysis',
    defaultConfig: {
      name: 'my-report',
    },
  },
  // AIML - Icons
  {
    id: 'sagemaker',
    name: 'SageMaker',
    category: 'AIML',
    type: 'icon',
    iconPath: '../../assets/icons/sagemaker.svg',
    isometricIconPath: '../../assets/icons/sagemaker-isometric.svg',
    description: 'Machine Learning Platform',
    defaultConfig: {
      name: 'my-notebook',
    },
  },
  {
    id: 'rekognition',
    name: 'Rekognition',
    category: 'AIML',
    type: 'icon',
    iconPath: '../../assets/icons/rekognition.svg',
    isometricIconPath: '../../assets/icons/rekognition-isometric.svg',
    description: 'Image Analysis',
    defaultConfig: {
      name: 'my-collection',
    },
  },
  {
    id: 'polly',
    name: 'Polly',
    category: 'AIML',
    type: 'icon',
    iconPath: '../../assets/icons/polly.svg',
    isometricIconPath: '../../assets/icons/polly-isometric.svg',
    description: 'Text to Speech',
    defaultConfig: {
      name: 'my-voice',
    },
  },
  {
    id: 'translate',
    name: 'Translate',
    category: 'AIML',
    type: 'icon',
    iconPath: '../../assets/icons/translate.svg',
    isometricIconPath: '../../assets/icons/translate-isometric.svg',
    description: 'Language Translation',
    defaultConfig: {
      name: 'my-translation',
    },
  },
];

export const getServicesByCategory = (category: ServiceCategory): ServiceDefinition[] => {
  return SERVICES.filter(s => s.category === category);
};

export const getServiceById = (id: string): ServiceDefinition | undefined => {
  return SERVICES.find(s => s.id === id);
};

export const CATEGORIES: ServiceCategory[] = ['Networking', 'Computing', 'Database', 'Storage', 'Security', 'Messaging', 'DevTools', 'Monitoring', 'AIML'];
