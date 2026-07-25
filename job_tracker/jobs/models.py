from django.db import models
from django.urls import reverse


class JobApplication(models.Model):
    APPLIED = "Applied"
    INTERVIEW = "Interview"
    OFFER = "Offer"
    ACCEPTED = "Accepted"
    REJECTED = "Rejected"

    STATUS_CHOICES = [
        (APPLIED, "Applied"),
        (INTERVIEW, "Interview"),
        (OFFER, "Offer"),
        (ACCEPTED, "Accepted"),
        (REJECTED, "Rejected"),
    ]

    company_name = models.CharField(max_length=150)
    position = models.CharField(max_length=150)
    job_location = models.CharField(max_length=150)
    salary = models.DecimalField(
        max_digits=10, decimal_places=2, null=True, blank=True
    )
    status = models.CharField(
        max_length=20, choices=STATUS_CHOICES, default=APPLIED
    )
    application_date = models.DateField()
    deadline = models.DateField()
    notes = models.TextField(max_length=500, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"{self.position} @ {self.company_name}"

    def get_absolute_url(self):
        return reverse("jobs:detail", args=[self.pk])

    @property
    def status_badge_class(self):
        """Bootstrap badge color per status, used in templates."""
        mapping = {
            self.APPLIED: "bg-primary",
            self.INTERVIEW: "bg-warning text-dark",
            self.OFFER: "bg-info text-dark",
            self.ACCEPTED: "bg-success",
            self.REJECTED: "bg-danger",
        }
        return mapping.get(self.status, "bg-secondary")
