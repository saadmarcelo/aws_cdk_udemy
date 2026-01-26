import { Construct } from 'constructs';
import * as cdk from 'aws-cdk-lib/core';
import { Bucket } from 'aws-cdk-lib/aws-s3';

export class PhotosStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    const photosBucket = new Bucket(this, 'PhotosBucket', {
      bucketName: 'photosbucketsaad',
    });

    new cdk.CfnOutput(this, 'photos-bucket', {
      value: photosBucket.bucketArn,
      exportName: 'photos-bucket',
    });
  }
}
