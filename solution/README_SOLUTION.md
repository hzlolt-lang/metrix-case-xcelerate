# Решение кейса metrix: запуск

Python 3.13. Версии библиотек зафиксированы в `requirements.txt`.

```bash
pip install -r requirements.txt
python solve.py
```

- Путь к данным: переменная `DATA` в начале `solve.py` (по умолчанию `data/`).
- Результат: папка `submission/`: `categories.csv`, `forecast.csv`, `plan.csv` (с колонкой `reason`), `method.md` (копируется из `method.md` рядом с кодом), плюс `report.md` (все цифры для защиты) и `similarity_by_sku.csv` (где похожесть точек работает).
- Время запуска ~30 секунд. LightGBM: seed фиксирован, deterministic=True, num_threads=2, повторный запуск даёт побайтно те же файлы.

Файлы: `features.py`: очистка и признаки, `solve.py`: модель, категории, план, отчёт.
