from django.shortcuts import render

# Create your views here.
import json
# from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from .models import Task
from django.contrib.auth.models import User
from django.views.decorators.csrf import ensure_csrf_cookie
from django.contrib.auth import authenticate,login
from django.contrib.auth import logout

## gets all the task get
def task_list(request):
# checks whether the user logged in
    if not request.user.is_authenticated:
        return JsonResponse(
        {"error": "Please login first"},
        status=401
    )
# handle get request
    if request.method == "GET":
        tasks = Task.objects.filter(user=request.user)

        data=[]

        for task in tasks:
            data.append({
                "id": task.id,
                "title": task.title,
                "completed": task.completed

            })
        return JsonResponse(data, safe=False)
    elif request.method == "POST":
        body = json.loads(request.body)

        title = body.get("title")
        task = Task.objects.create(
            title=title,
            user=request.user
        )
        return JsonResponse({
            "id": task.id,
            "title": task.title,
            "completed": task.completed
        }, status=201)

 # patch and delete
# @csrf_exempt
def task_details(request,task_id):
    if not request.user.is_authenticated:
        return JsonResponse(
        {"error": "Please login first"},
        status=401
    )
    try:
        task= Task.objects.get(
            id=task_id,
            user= request.user
            )

    except Task.DoesNotExist:
        return JsonResponse({'error':"task not found"},status=404)

    if request.method=='PATCH':
        body =json.loads(request.body)

        task.completed = body.get('completed')
        task.save()

        return JsonResponse({
            "id":task.id,
            "title":task.title,
            "completed":task.completed
        })

    elif request.method == "DELETE":

        task.delete()

        return JsonResponse({
            "message": "Task deleted successfully"
        })
    return JsonResponse({'error':"method not allowed"},status=405)


## signup


def signup(request):
    if request.method == 'POST':
        body = json.loads(request.body)

        username = body.get('username')
        email = body.get('email')
        password = body.get('password')

        if not username or not email or not password:
            return JsonResponse(
                {"error": "All fields are required"},
                status=400
            )

        # Check duplicate email
        if User.objects.filter(email__iexact=email).exists():
            return JsonResponse(
                {"error": "Email already registered"},
                status=400
            )

        # Use email as the unique internal username
        user = User.objects.create_user(
            username=email,
            email=email,
            password=password,
            first_name=username
        )

        return JsonResponse(
            {"message": "User registered successfully"},
            status=201
        )

    return JsonResponse(
        {"error": "Method not allowed"},
        status=405
    )


@ensure_csrf_cookie
def csrf_token(request):
    return JsonResponse(
        {'message': 'csrf cookie is set'}
    )

#login
def user_login(request):

    # Allow only POST requests
    if request.method == "POST":

        # Read JSON data sent by frontend
        body = json.loads(request.body)

        # Extract email and password
        email = body.get("email")
        password = body.get("password")

        # Authenticate user using email and password
        # Email is stored in Django's username field during signup
        user = authenticate(
            request,
            username=email,
            password=password
        )

        # Check whether authentication was successful
        if user is not None:

            # Create login session for the authenticated user
            login(request, user)

            return JsonResponse({
                "message": "Login successful"
            })

        # Return error if credentials are incorrect
        return JsonResponse({
            "error": "Invalid email or password"
        }, status=401)

    # Reject methods other than POST
    return JsonResponse({
        "error": "Method not allowed"
    }, status=405)


#logout
def user_logout(request):
    if request.method == "POST":
        logout(request)

        return JsonResponse({
            "message": "Logout successful"
        })

    return JsonResponse({
        "error": "Method not allowed"
    }, status=405)