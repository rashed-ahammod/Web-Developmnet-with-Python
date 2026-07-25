from django.contrib import messages
from django.shortcuts import get_object_or_404, redirect, render

from .forms import JobApplicationForm
from .models import JobApplication


def home(request):
    """Dashboard with total count and per-status breakdown."""
    applications = JobApplication.objects.all()
    status_counts = {
        label: applications.filter(status=value).count()
        for value, label in JobApplication.STATUS_CHOICES
    }
    context = {
        "total_count": applications.count(),
        "status_counts": status_counts,
    }
    return render(request, "home.html", context)


def job_list(request):
    """Read: display all job applications in a table."""
    applications = JobApplication.objects.all()
    return render(request, "jobs/list.html", {"applications": applications})


def job_create(request):
    """Create: add a new job application."""
    if request.method == "POST":
        form = JobApplicationForm(request.POST)
        if form.is_valid():
            application = form.save()
            messages.success(
                request,
                f"Application for {application.position} at {application.company_name} "
                "was created successfully.",
            )
            return redirect("jobs:list")
    else:
        form = JobApplicationForm()
    return render(request, "jobs/create.html", {"form": form})


def job_detail(request, pk):
    """Bonus: detail page for a single application."""
    application = get_object_or_404(JobApplication, pk=pk)
    return render(request, "jobs/detail.html", {"application": application})


def job_update(request, pk):
    """Update: edit an existing application."""
    application = get_object_or_404(JobApplication, pk=pk)
    if request.method == "POST":
        form = JobApplicationForm(request.POST, instance=application)
        if form.is_valid():
            form.save()
            messages.success(
                request,
                f"Application for {application.position} at {application.company_name} "
                "was updated successfully.",
            )
            return redirect("jobs:list")
    else:
        form = JobApplicationForm(instance=application)
    return render(
        request, "jobs/update.html", {"form": form, "application": application}
    )


def job_delete(request, pk):
    """Delete: show a confirmation page before deleting."""
    application = get_object_or_404(JobApplication, pk=pk)
    if request.method == "POST":
        company_name = application.company_name
        position = application.position
        application.delete()
        messages.success(
            request, f"Application for {position} at {company_name} was deleted."
        )
        return redirect("jobs:list")
    return render(request, "jobs/delete.html", {"application": application})
