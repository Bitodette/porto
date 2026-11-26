---
judul: Linear Programming Models
mata_kuliah: riset-operasi
ringkasan: Formulating a linear program and reading the solution, including a small production planning example.
urutan: 20
---

## Anatomy of a linear program

A linear program has three parts:

- Decision variables — the quantities we control.
- Objective function — the value we want to maximize or minimize.
- Constraints — the limits the decision must respect.

## Example

<figure><a href="https://google.com"><img src="/media/IMG_20231208_162020_099.jpg" alt="test" title="tes"></a><figcaption>Partial views lead to wrong conclusions. The whole system is needed to understand the elephant</figcaption></figure>

A workshop produces two products. Each product needs a different amount of labor and material, and the workshop has limited hours and stock. The goal is to choose production quantities that maximize contribution while staying within those limits.

Once the model is written, we can solve it graphically or with a solver, then check which constraints are binding. That tells us where additional capacity would matter most.
