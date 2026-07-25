from datetime import datetime


class RequestLoggerMiddleware:
    """
    Logs the current date/time, HTTP method, and requested path
    for every incoming request.

    Example console output:
    ---------------------------------
    Time   : 2026-07-22 10:45 AM
    Method : GET
    Path   : /jobs/
    ---------------------------------
    """

    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        timestamp = datetime.now().strftime("%Y-%m-%d %I:%M %p")
        print("---------------------------------")
        print(f"Time   : {timestamp}")
        print(f"Method : {request.method}")
        print(f"Path   : {request.path}")
        print("---------------------------------")

        response = self.get_response(request)
        return response
