#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib/core';
//import { CdkStarterStack } from "../lib/cdk-starter-stack";

import { PhotosStack } from '../lib/PhotosStack';
import { PhotosHandlerStack } from '../lib/PhotosHandlerStack';

const app = new cdk.App();
//new CdkStarterStack(app, "CdkStarterStack");
new PhotosStack(app, 'PhotosStack', {
  env: {
    account: '904233091422',
    region: 'sa-east-1',
  },
});
new PhotosHandlerStack(app, 'PhotosHandlerStack', {
  env: {
    account: '904233091422',
    region: 'sa-east-1',
  },
});
