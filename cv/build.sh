#!/bin/sh
# Run from any directory. The source and PDF are both public.
set -eu
cd "$(dirname "$0")"
if ! command -v pdflatex >/dev/null 2>&1; then
    PATH="$HOME/.config/latexdo/tex/.TinyTeX/bin/x86_64-linux:$PATH"
fi
mkdir -p .build
for pass in 1 2; do
    pdflatex -no-shell-escape -halt-on-error -interaction=nonstopmode \
        -output-directory=.build main.tex
done
mv .build/main.pdf Roman_Potapov_CV.pdf
