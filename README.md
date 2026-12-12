# Кейс metrix · XCELERATE 2026

Решение кейса «Куда поставить товар и сколько он продаст».

## Что где лежит

- `SHPARGALKA.md` — шпаргалка к защите: запуск, текст по слайдам, термины, вопросы жюри с ответами.
- `presentation/Metrix case - compassion - prostaya.pptx` — простая версия: основа для дизайна, на каждом слайде ответы на вопросы жюри.
- `presentation/Metrix case - komanda.pptx` — итоговая презентация (защита + приложение с кодом и файлами).
- `presentation/src/` — скрипты, которыми собирается презентация (Node.js + pptxgenjs).
- `solution/` — код решения: `features.py`, `solve.py`, `requirements.txt`, README с запуском.
- `solution/submission/` — готовые файлы ответа: `categories.csv`, `forecast.csv`, `plan.csv`, `method.md`, `report.md`.

## Как запустить решение

1. Python 3.13.
2. Положить папку `data/` из архива кейса рядом с `solve.py` (в репозиторий данные организаторов не выкладываем).
3. `pip install -r requirements.txt`
4. `python solve.py` — через ~30 секунд появится папка `submission/`.

## Шрифт презентации

Презентация сделана шрифтом Montserrat (бесплатный, fonts.google.com). Установите его на ноутбук, с которого показываете.
