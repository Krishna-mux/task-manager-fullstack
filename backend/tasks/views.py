from django.shortcuts import render

# Create your views here.
import json
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from .models import Task

@csrf_exempt
def task_list(request):
    if request.method == "GET":
        tasks = Task.objects.all()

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
            title=title
        )
        return JsonResponse({
            "id": task.id,
            "title": task.title,
            "completed": task.completed
        }, status=201)

@csrf_exempt
def task_details(request,task_id):
    try:
        task= Task.objects.get(id=task_id)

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