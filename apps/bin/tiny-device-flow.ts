#!/usr/bin/env node
import { nextJsExport } from '../lib/process/setup.js';
import { TinyDeviceFlowStack } from '../lib/tiny-device-flow-stack.js';
import * as cdk from 'aws-cdk-lib';

nextJsExport();

const app = new cdk.App();
const env = app.node.tryGetContext('env') as string;

const context = app.node.tryGetContext(env);

new TinyDeviceFlowStack(app, `${env}-tiny-device-flow-stack`, {
  name: `${env}-tiny-device-flow`,
  environment: env,
  ...context,
});
