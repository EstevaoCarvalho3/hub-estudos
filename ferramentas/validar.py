"""Confere os blocos `questao` e `pratica` de todas as trilhas. Uso: python -X utf8 ferramentas/validar.py"""
import json
import re
import sys
from pathlib import Path

CONTEUDO = Path(__file__).resolve().parent.parent / 'content'
EXIGE = {'criar': {'campo'}, 'conta': {'var', 'pergunta', 'dica'}, 'classificar': {'grupos', 'item'}, 'ordenar': {'passo'}}
erros = []


def partes(texto):
    return [x.strip() for x in texto.split('|')]


for trilha in json.loads((CONTEUDO / 'catalogo.json').read_text(encoding='utf-8'))['trilhas']:
    praticas, questoes = {}, 0
    for m in trilha['materiais']:
        texto = (CONTEUDO / trilha['id'] / m['arquivo']).read_text(encoding='utf-8')
        if texto.count('```') % 2:
            erros.append(f"{trilha['id']}/{m['id']}: bloco de código sem fechar")
        for tipo, corpo in re.findall(r'^```(questao|pratica)\n(.*?)^```$', texto, re.S | re.M):
            onde = f"{trilha['id']}/{m['id']}"
            if tipo == 'questao':
                questoes += 1
                if len(re.findall(r'^\*[A-E]\)', corpo, re.M)) != 1 or '\n>' not in corpo:
                    erros.append(f'{onde}: questão sem resposta única ou sem explicação')
                continue
            linhas = [x.split(':', 1) for x in corpo.strip().split('\n')]
            if any(len(x) != 2 for x in linhas):
                erros.append(f'{onde}: linha sem "chave: valor"')
                continue
            d = {}
            for chave, valor in linhas:
                d.setdefault(chave, []).append(valor.strip())
            nome = f"{m['id']}/{d.get('id', ['?'])[0]}"
            if nome in praticas:
                erros.append(f'{onde}: id repetido {nome}')
            praticas[nome] = d
            falta = ({'tipo', 'id', 'titulo', 'pedido'} | EXIGE.get(d.get('tipo', [''])[0], {'tipo válido'})) - set(d)
            if falta:
                erros.append(f'{onde}/{nome}: falta {sorted(falta)}')
            if 'modelo' in d and len(d['modelo']) != len(d.get('campo', [])):
                erros.append(f'{nome}: número de modelos diferente do de campos')
            for item in d.get('item', []):
                p = partes(item)
                if len(p) != 3 or p[1] not in partes(d['grupos'][0]):
                    erros.append(f'{nome}: item com grupo inválido: {item[:50]}')
    if trilha.get('flashcards'):
        aulas = {m['id'] for m in trilha['materiais']}
        for c in json.loads((CONTEUDO / trilha['id'] / trilha['flashcards']).read_text(encoding='utf-8')):
            if c.get('modulo') and c['modulo'] not in aulas:
                erros.append(f"{trilha['id']}: cartão com aula que não existe: {c['frente']}")
    for projeto in trilha.get('projetos', []):
        for peca in projeto['pecas']:
            if praticas.get(peca['pratica'], {}).get('tipo') != ['criar']:
                erros.append(f"{trilha['id']}: projeto aponta para criação que não existe: {peca['pratica']}")
    for nome, d in praticas.items():
        puxados = [partes(c)[2] for c in d.get('campo', []) if c.count('|') == 2]
        for ref in d.get('antes', []) + puxados:
            if ref not in praticas:
                erros.append(f"{trilha['id']}/{nome}: referência inexistente {ref}")
    anunciado = re.search(r'(\d+) exercícios', trilha.get('resumo', ''))
    if anunciado and int(anunciado[1]) != questoes + len(praticas):
        erros.append(f"{trilha['id']}: o resumo do catálogo diz {anunciado[1]} exercícios, mas são {questoes + len(praticas)}")
    print(f"{trilha['id']}: {questoes} questões, {len(praticas)} práticas")

print('PROBLEMAS:' if erros else 'Tudo certo.', *erros, sep='\n')
sys.exit(bool(erros))
