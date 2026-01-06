from django.db import models

class SBOM(models.Model):
    name = models.CharField(max_length=255)
    created_at = models.DateTimeField(auto_now_add=True)
    raw_data = models.JSONField()  # Stocke le SBOM JSON

    def __str__(self):
        return self.name
