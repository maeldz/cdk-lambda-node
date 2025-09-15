import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import * as apigateway from 'aws-cdk-lib/aws-apigateway';

export class LambdaStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    const defaultConfig: Omit<cdk.aws_lambda.FunctionProps, 'code'> = {
      runtime: lambda.Runtime.NODEJS_18_X,
      timeout: cdk.Duration.minutes(5),
      memorySize: 512,
      handler: 'index.handler',
    };

    const vehiclesMain = new lambda.Function(this, ' vehiclesMain', {
      ...defaultConfig,
      code: lambda.Code.fromAsset('lambdas/vehicles'),
    });

    const getran = new lambda.Function(this, 'getran', {
      ...defaultConfig,
      code: lambda.Code.fromAsset('lambdas/vehicles/getran'),
    })

    getran.grantInvoke(vehiclesMain);

    new apigateway.LambdaRestApi(this, 'vehicles', {
      handler: vehiclesMain
    });
  }
}
