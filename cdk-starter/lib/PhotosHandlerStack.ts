import { Construct } from 'constructs';
import * as cdk from 'aws-cdk-lib/core';
import { Code, Function as LambdaFunction, Runtime } from 'aws-cdk-lib/aws-lambda';
import { Fn } from 'aws-cdk-lib/core';

export class PhotosHandlerStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    const targetBucket = Fn.importValue('photos-bucket');

    new LambdaFunction(this, 'Photoshandler', {
      runtime: Runtime.NODEJS_20_X,
      handler: 'index.handler',
      code: Code.fromInline(`
      exports.handler = async (event) => {
        console.log("hello!: " + process.env.TARGET_BUCKET)
      };

    `),
      environment: {
        TARGET_BUCKET: targetBucket,
      },
    });
  }
}
