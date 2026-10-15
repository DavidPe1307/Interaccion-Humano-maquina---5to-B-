import os
import matplotlib.pyplot as plt

# Datos de touchpoints.md: (nombre, emoción, valor)
touchpoints = [
    ("Abre módulo", "Curiosidad", 1),
    ("Lee ayudas", "Claridad", 1),
    ("Llena campos", "Cansancio", -1),
    ("Dato inválido", "Frustración", -3),
    ("Botón apagado", "Incertidumbre", -2),
    ("Pulsa Guardar", "Expectativa", 0),
    ("Ve el listado", "Alivio", 2),
]
momentos_verdad = [4, 6]  # posiciones (desde 1)

x = list(range(1, len(touchpoints) + 1))
valores = [t[2] for t in touchpoints]
etiquetas = [f"{i}. {t[0]}\n({t[1]})" for i, t in zip(x, touchpoints)]

plt.figure(figsize=(12, 5.5))
plt.plot(x, valores, marker="o", linewidth=2)
plt.axhline(0, linestyle="--", linewidth=1, color="gray")
for xi, v in zip(x, valores):
    plt.annotate(f"{v:+d}", (xi, v), textcoords="offset points",
                 xytext=(0, -18), ha="center")
for i in momentos_verdad:
    plt.scatter(i, valores[i - 1], s=300, facecolors="none",
                edgecolors="red", linewidths=2)
    plt.annotate("Momento de verdad", (i, valores[i - 1]),
                 textcoords="offset points", xytext=(0, 18),
                 ha="center", color="red")
plt.xticks(x, etiquetas, fontsize=8)
plt.yticks(range(-3, 4))
plt.ylim(-3.6, 3.6)
plt.ylabel("Valoración emocional (-3 a +3)")
plt.title("Curva emocional UX - Registrar evaluación y verla en el listado")
plt.tight_layout()

carpeta = os.path.dirname(os.path.abspath(__file__))
plt.savefig(os.path.join(carpeta, "curva_emocional.png"), dpi=200)
print("Listo: curva_emocional.png")
