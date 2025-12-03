import { useState, useEffect } from 'react';

export function useCopyToClipboard(timeout = 2000) {
  const [copied, setCopied] = useState(false);
  const [copiedValue, setCopiedValue] = useState(null);

  const handleCopy = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setCopiedValue(text);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    if (copied) {
      const timer = setTimeout(() => {
        setCopied(false);
      }, timeout);

      return () => clearTimeout(timer);
    }
  }, [copied, timeout]);

  return {copied, copiedValue, handleCopy}
}
