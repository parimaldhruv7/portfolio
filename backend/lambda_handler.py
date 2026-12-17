"""AWS Lambda entry point.

Request flow: API Gateway -> Mangum -> the FastAPI app in server.py.

Lambda handler setting: lambda_handler.handler
"""
from mangum import Mangum

from server import app

# lifespan="off": server.py has no startup logic, and Lambda does not send lifespan events.
handler = Mangum(app, lifespan="off")
