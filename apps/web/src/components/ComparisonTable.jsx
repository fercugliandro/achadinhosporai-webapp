
import React from 'react';
import { Check, X, ExternalLink } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

const ComparisonTable = ({ comparison }) => {
  return (
    <Card className="shadow-lg rounded-2xl overflow-hidden">
      <CardHeader className="bg-muted">
        <CardTitle className="text-2xl font-semibold" style={{ textWrap: 'balance' }}>
          {comparison.title}
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
          {comparison.products.map((product, idx) => (
            <div
              key={idx}
              className={`p-6 ${idx === 0 ? 'md:border-r' : ''} ${
                product.recommended ? 'bg-primary/5 ring-2 ring-primary' : ''
              }`}
            >
              {product.recommended && (
                <div className="mb-4">
                  <span className="inline-block px-3 py-1 text-xs font-semibold bg-primary text-primary-foreground rounded-full">
                    Recomendado
                  </span>
                </div>
              )}
              
              <div className="aspect-square mb-4 overflow-hidden rounded-xl bg-muted">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <h3 className="text-xl font-semibold mb-2" style={{ textWrap: 'balance' }}>
                {product.name}
              </h3>
              <p className="text-3xl font-bold text-primary mb-4" style={{ fontVariantNumeric: 'tabular-nums' }}>
                {product.price}
              </p>

              <div className="space-y-4 mb-6">
                <div>
                  <h4 className="text-sm font-semibold mb-2">Especificações</h4>
                  <ul className="space-y-1">
                    {product.specs.map((spec, i) => (
                      <li key={i} className="text-sm text-muted-foreground">
                        {spec}
                      </li>
                    ))}
                  </ul>
                </div>

                <Separator />

                <div>
                  <h4 className="text-sm font-semibold mb-2 text-green-600">Prós</h4>
                  <ul className="space-y-1">
                    {product.pros.map((pro, i) => (
                      <li key={i} className="text-sm flex items-start gap-2">
                        <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>{pro}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-sm font-semibold mb-2 text-destructive">Contras</h4>
                  <ul className="space-y-1">
                    {product.cons.map((con, i) => (
                      <li key={i} className="text-sm flex items-start gap-2">
                        <X className="h-4 w-4 text-destructive mt-0.5 flex-shrink-0" />
                        <span>{con}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <Button
                className={`w-full transition-all duration-200 active:scale-[0.98] ${
                  product.recommended
                    ? 'bg-primary hover:bg-primary/90 text-primary-foreground'
                    : 'bg-secondary hover:bg-secondary/90 text-secondary-foreground'
                }`}
                asChild
              >
                <a href={product.amazonLink} target="_blank" rel="noopener noreferrer">
                  Ver na Amazon
                  <ExternalLink className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default ComparisonTable;
