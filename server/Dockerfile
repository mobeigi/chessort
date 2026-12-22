FROM python:3.12-alpine

WORKDIR /server

COPY ./chessortserver ./chessortserver
COPY ./requirements.txt ./requirements.txt

# Upgrade past the known vulnerabilities in the base image's bundled pip.
RUN python -m pip install --no-cache-dir --upgrade pip==26.3.1
RUN python -m pip install --no-cache-dir -r requirements.txt

EXPOSE 64355

CMD ["python", "-u", "-m", "chessortserver"]
