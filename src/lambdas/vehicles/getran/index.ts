import { APIGatewayProxyEvent, APIGatewayProxyResult } from 'aws-lambda';

export const handler = async (event: APIGatewayProxyEvent): Promise<APIGatewayProxyResult> => {
  const body = JSON.parse(event.body || '{}');
  const { licensePlate, registryId } = body;

  return {
    statusCode: 200,
    body: JSON.stringify({
      message: `Getran processou os dados: ${licensePlate}, ${registryId}`,
    }),
  };
};
