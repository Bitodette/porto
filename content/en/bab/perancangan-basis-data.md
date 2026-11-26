---
judul: Database Design
mata_kuliah: basis-data
ringkasan: From requirements to an entity-relationship model and a normalized relational schema.
urutan: 10
---
## Start with the questions

A good database begins with the questions the system must answer. Before drawing tables, list the entities, the facts we need to store about them, and the relationships between them.

## From model to schema

An entity-relationship model gives us a shared picture. We then translate entities into tables, relationships into keys, and check the result with normalization. The goal is not to remove every redundancy, but to keep the data consistent and the queries clear.

## Practice

Take a small case — a course enrollment system, for example — and identify its entities, attributes, and relationships. Sketch the schema, then write three queries the system should support.
