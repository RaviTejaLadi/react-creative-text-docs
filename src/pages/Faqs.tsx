import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const Faqs = () => {
  const faqItems = [
    {
      question: 'Can I use custom fonts instead of Google Fonts?',
      answer:
        'Yes! You can use any web font by loading it in your CSS and passing the font family name to the `fontFamily` prop.',
    },
    {
      question: 'How do I optimize performance with many text instances?',
      answer:
        'Use the same `fontFamily` across instances to benefit from font caching, and consider disabling heavy effects on mobile devices.',
    },
    {
      question: 'Can I animate the text properties dynamically?',
      answer:
        'Yes! You can change props dynamically, and the component will update accordingly. For complex animations, consider using CSS transitions or animation libraries.',
    },
    {
      question: 'Is server-side rendering (SSR) supported?',
      answer:
        'Yes, the component works with SSR frameworks like Next.js. Font loading is handled client-side for optimal performance.',
    },
    {
      question: 'How do I handle accessibility?',
      answer:
        'The component renders semantic SVG with proper text elements. For additional accessibility, consider providing alternative text or using semantic HTML wrappers.',
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-center">
            Frequently Asked Questions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full">
            {faqItems.map((item, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border border-input mb-2 rounded-lg px-4 "
              >
                <AccordionTrigger className="text-left text-foreground font-medium hover:no-underline">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pl-4">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>
    </div>
  );
};

export default Faqs;
