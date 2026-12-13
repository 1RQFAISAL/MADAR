FROM python:3.11-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    HF_HOME=/tmp/hf_cache \
    PORT=7860

RUN apt-get update && apt-get install -y --no-install-recommends \
    curl bzip2 ca-certificates \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

RUN pip install --no-cache-dir ptts "sherpa-onnx<2.0" numpy

# Pre-bake Chinese (Kokoro-82M v1.1 INT8) & Russian (Piper Irina Medium) offline weights
RUN mkdir -p /app/models /tmp/hf_cache /tmp/madar_voice_cache && \
    curl -fL "https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/kokoro-int8-multi-lang-v1_1.tar.bz2" -o /tmp/k.tar.bz2 && \
    tar -xjf /tmp/k.tar.bz2 -C /app/models && rm -f /tmp/k.tar.bz2 && \
    curl -fL "https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/vits-piper-ru_RU-irina-medium.tar.bz2" -o /tmp/r.tar.bz2 && \
    tar -xjf /tmp/r.tar.bz2 -C /app/models && rm -f /tmp/r.tar.bz2 && \
    chmod -R 777 /tmp/hf_cache /tmp/madar_voice_cache

COPY app.py /app/app.py

EXPOSE 7860
CMD ["python", "-u", "/app/app.py"]
