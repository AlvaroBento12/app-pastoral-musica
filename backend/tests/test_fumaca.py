import pytest
from django.db import connection


@pytest.mark.django_db
def test_ola_responde_e_banco_e_postgresql(client):
    resposta = client.get("/api/ola/")
    assert resposta.status_code == 200
    assert resposta.json() == {"mensagem": "Olá do Tom Litúrgico"}
    assert connection.vendor == "postgresql"
