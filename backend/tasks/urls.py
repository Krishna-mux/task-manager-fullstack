
from django.urls import path
from .views import task_list,task_details

urlpatterns=[
    path('tasks/',task_list),
    path('tasks/<int:task_id>/',task_details),
]   