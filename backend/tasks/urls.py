
from django.urls import path
from .views import task_list,task_details,signup,csrf_token,user_login,user_logout

urlpatterns=[
    path('tasks/',task_list),
    path('tasks/<int:task_id>/',task_details),
    path('signup/',signup),
    path('csrf/',csrf_token),
    path('login/',user_login ),
    path('logout/', user_logout),
]