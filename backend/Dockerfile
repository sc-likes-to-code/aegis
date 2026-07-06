FROM python:3.11-slim

# Prevent writing pyc files and buffering stdout/stderr
ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1

WORKDIR /app

# Install system utilities needed for building packages
RUN apt-get update && apt-get install -y --no-install-recommends \
    build-essential \
    libpq-dev \
    curl \
    && rm -rf /var/lib/apt/lists/*

# Install python dependencies
COPY requirements.txt /app/
RUN pip install --no-cache-dir -r requirements.txt

# Copy backend files
COPY . /app/

# Create file uploads target dir
RUN mkdir -p /app/uploads

EXPOSE 8000

# Start Uvicorn. Note: startup migrations & seeding run automatically in lifespan handler.
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
