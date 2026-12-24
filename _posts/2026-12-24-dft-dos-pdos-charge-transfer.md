---
layout: post
title: Understanding DOS, PDOS and Interfacial Charge Transfer
date: 2026-12-24 14:40:00 +0900
description: A practical framework for interpreting electronic structure and building evidence for charge transfer in material
  interfaces.
permalink: /blog/2026/dft-dos-pdos-charge-transfer/
tags:
  - dft
  - vasp
  - materials-science
  - electronic-structure
categories:
  - tutorials
research_note: true
note_topic: Computational chemistry
note_color: blue
note_featured: false
related_posts: false
---

<link rel="stylesheet" href="{{ '/assets/css/blog-research-notes.css' | relative_url }}">

<div class="td-note-marker td-note-blue" aria-hidden="true"></div>

Density functional theory (DFT) is widely used in materials research to investigate electronic structure. A useful interpretation requires distinguishing what a calculated quantity actually represents from the mechanism that a researcher hopes to establish.

## Density of states (DOS)

The density of states describes the distribution of electronic states as a function of energy. It helps identify the energies at which states are available, whether a model has a band gap, and how its electronic structure changes when materials are combined.

An energy reference must be made explicit. In many plots the Fermi energy is set to zero, but separate calculations cannot always be compared directly merely by shifting their Fermi levels to zero. Band alignment across different systems may require a common reference, such as the vacuum level for suitable slab calculations.

## Projected density of states (PDOS)

The projected density of states resolves contributions from selected atoms or orbital characters. A PDOS plot can help identify which components contribute to states near the valence and conduction band edges.

Overlap between orbital contributions at similar energies is consistent with possible electronic coupling, but does not by itself quantify charge transfer or demonstrate its direction. The interpretation becomes stronger when projected electronic structure is compared with spatial charge information.

## Charge density difference and Bader analysis

Charge density difference plots can visualize redistribution after formation of an interface. A typical comparison subtracts the charge densities of the separated components, evaluated in consistent geometries and computational settings, from that of the combined system.

A Bader charge analysis provides a complementary partitioning of the electron density. It can be used to compare charge changes across atoms or material components, although assigned charges depend on the partitioning convention.

## A practical interpretation workflow

1. Establish converged structures and numerical parameters before analysing electronic properties.
2. Compare DOS and PDOS on a consistent energy reference.
3. Examine charge density difference and quantify charge redistribution with a clearly stated analysis method.
4. Distinguish ground-state interfacial redistribution from photoexcited or reaction-driven charge transport.
5. Compare calculated trends with appropriate experimental evidence where available.

## Research perspective

For photocatalytic heterostructures, I am interested in combining these descriptors with experimental characterization to develop a coherent understanding of interfacial electronic interactions.

Importantly, a predicted electronic structure is a model-based result. Its relevance depends on the represented structure, surface termination, computational approximations and convergence. Claims about a reaction mechanism should reflect these limitations rather than relying on a single attractive plot.

See my [Research](/research/) page for related interests in computational materials chemistry.
