
declare const pdfjsLib: any;
declare const mammoth: any;
declare const Tesseract: any;

// A simple heuristic to check if a PDF is likely scanned (image-based)
const isPdfScanned = (text: string): boolean => {
    // If text is very short or contains many non-alphanumeric characters, it might be an OCR failure or scanned
    if (text.trim().length < 200) {
        return true;
    }
    const alphanumericRatio = text.replace(/[^a-zA-Z0-9]/g, '').length / text.length;
    return alphanumericRatio < 0.5;
};

export const extractTextFromFile = async (file: File, setProgress: (message: string) => void): Promise<string> => {
    const fileType = file.type;
    const arrayBuffer = await file.arrayBuffer();

    if (fileType === 'application/pdf') {
        const pdf = await pdfjsLib.getDocument(arrayBuffer).promise;
        let fullText = '';
        for (let i = 1; i <= pdf.numPages; i++) {
            setProgress(`Reading PDF page ${i} of ${pdf.numPages}...`);
            const page = await pdf.getPage(i);
            const textContent = await page.getTextContent();
            const pageText = textContent.items.map((item: any) => item.str).join(' ');
            fullText += pageText + '\n';
        }

        if (isPdfScanned(fullText)) {
            setProgress('Text-based extraction failed. Attempting OCR on the document. This might be slow...');
            const worker = await Tesseract.createWorker('eng', 1, {
                logger: (m: any) => {
                     if (m.status === 'recognizing text') {
                        setProgress(`OCR in progress: ${Math.round(m.progress * 100)}%`);
                    }
                },
            });
            const { data: { text } } = await worker.recognize(file);
            await worker.terminate();
            return text;
        }

        return fullText;

    } else if (fileType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
        setProgress('Reading DOCX file...');
        const result = await mammoth.extractRawText({ arrayBuffer });
        return result.value;
    } else {
        throw new Error('Unsupported file type.');
    }
};
