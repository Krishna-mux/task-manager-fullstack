from django.db import models
from django.conf import settings

# Create your models here.
class Task(models.Model):
    title=models.CharField(max_length=200)
    completed=models.BooleanField(default=False)
    ##Authentication
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='tasks',
    )
    ## the below code is to see the database content in  python manage.py shell mean to perform simple sql operations and to see data
    def __str__(self):
        return self.title