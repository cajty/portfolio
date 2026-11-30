import { Fragment } from 'react';

/**
 * Renders copy that uses **double asterisks** for bold anchors.
 * Bold is the only permitted emphasis; italics never render.
 */
export function PlainText({ text }: { text: string }) {
    const parts = text.split(/(\*\*[^*]+\*\*)/g);

    return (
        <>
            {parts.map((part, index) => {
                if (part.startsWith('**') && part.endsWith('**')) {
                    return <strong key={index}>{part.slice(2, -2)}</strong>;
                }

                return <Fragment key={index}>{part}</Fragment>;
            })}
        </>
    );
}

export default PlainText;
