import os
import logging
from logging.handlers import RotatingFileHandler

# Define log folder
LOG_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))), "logs")
os.makedirs(LOG_DIR, exist_ok=True)

# Standard Log Formatter
LOG_FORMAT = "%(asctime)s - %(name)s - %(levelname)s - %(message)s"
formatter = logging.Formatter(LOG_FORMAT)

def setup_logger(name: str, log_file: str, level=logging.INFO) -> logging.Logger:
  logger = logging.getLogger(name)
  logger.setLevel(level)
  
  # Avoid duplicate handlers
  if not logger.handlers:
    # 1. Console Handler
    console_handler = logging.StreamHandler()
    console_handler.setFormatter(formatter)
    logger.addHandler(console_handler)
    
    # 2. File Handler (Rotating log file, limit 5MB per file, max 5 backups)
    file_path = os.path.join(LOG_DIR, log_file)
    file_handler = RotatingFileHandler(file_path, maxBytes=5 * 1024 * 1024, backupCount=5)
    file_handler.setFormatter(formatter)
    logger.addHandler(file_handler)
    
  return logger

# Separate Logger Instantiations
app_logger = setup_logger("aegis.app", "app.log")
auth_logger = setup_logger("aegis.auth", "auth.log")
api_logger = setup_logger("aegis.api", "api.log")
error_logger = setup_logger("aegis.errors", "errors.log", level=logging.ERROR)
audit_logger = setup_logger("aegis.audit", "audit.log")
