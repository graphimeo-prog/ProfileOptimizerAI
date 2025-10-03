import React, { useState, useCallback } from 'react';
import { generateContentWithImage } from '../services/geminiService';
import { SparklesIcon, ClipboardIcon, UploadIcon } from './icons';

const PHOTO_ANALYSIS_PROMPT = `Tu es un expert en image de marque personnelle et un coach de carrière spécialisé dans LinkedIn. Analyse cette photo pour une utilisation comme photo de profil LinkedIn. Évalue sa qualité professionnelle en te basant sur les critères suivants : 
- Cadrage (règle des tiers, gros plan du visage et des épaules)
- Éclairage (naturel, doux, sans ombres dures sur le visage)
- Arrière-plan (neutre, flou, non distrayant)
- Expression faciale (sourire authentique, confiance, regard vers l'objectif)
- Tenue vestimentaire (professionnelle et appropriée au secteur d'activité)
- Qualité de l'image (nette, haute résolution).

Fournis une analyse constructive et des suggestions concrètes d'amélioration sous forme de liste à puces. Termine en décrivant en quelques phrases les caractéristiques d'une photo de profil LinkedIn idéale pour inspirer l'utilisateur.`;

const toBase64 = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      resolve(result.split(',')[1]);
    };
    reader.onerror = (error) => reject(error);
  });


const LoadingSpinner: React.FC = () => (
    <div className="flex justify-center items-center space-x-2">
        <div className="w-2 h-2 rounded-full bg-linkedin-blue animate-bounce" style={{ animationDelay: '0s' }}></div>
        <div className="w-2 h-2 rounded-full bg-linkedin-blue animate-bounce" style={{ animationDelay: '0.2s' }}></div>
        <div className="w-2 h-2 rounded-full bg-linkedin-blue animate-bounce" style={{ animationDelay: '0.4s' }}></div>
    </div>
);


export const PhotoAnalyzerCard: React.FC = () => {
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [output, setOutput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [copied, setCopied] = useState(false);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            if (file.size > 10 * 1024 * 1024) { // 10MB limit
                setError('Le fichier est trop volumineux. La taille maximale est de 10 Mo.');
                return;
            }
            setError('');
            setImageFile(file);
            setPreviewUrl(URL.createObjectURL(file));
        }
    };

    const handleAnalyze = useCallback(async () => {
        if (!imageFile) {
            setError('Veuillez d\'abord télécharger une photo.');
            return;
        }
        setIsLoading(true);
        setError('');
        setOutput('');

        try {
            const base64Image = await toBase64(imageFile);
            const result = await generateContentWithImage(PHOTO_ANALYSIS_PROMPT, base64Image, imageFile.type);
            setOutput(result);
        } catch (e) {
            setError('Une erreur est survenue lors de l\'analyse de l\'image.');
            console.error(e);
        } finally {
            setIsLoading(false);
        }
    }, [imageFile]);

    const handleCopy = () => {
        navigator.clipboard.writeText(output);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="bg-white p-6 rounded-lg border border-linkedin-border shadow-sm">
            <div className="mt-6">
                <label htmlFor="photo-upload" className="cursor-pointer block w-full p-6 border-2 border-dashed border-gray-300 rounded-md text-center hover:border-linkedin-blue transition-colors duration-200">
                    {previewUrl ? (
                        <div className="flex flex-col items-center">
                            <img src={previewUrl} alt="Aperçu du profil" className="max-h-48 mx-auto rounded-full aspect-square object-cover border-4 border-white shadow-md" />
                            <span className="mt-4 block text-sm font-medium text-linkedin-blue">
                                Cliquez ici pour changer de photo
                            </span>
                        </div>
                    ) : (
                        <div className="flex flex-col items-center">
                            <UploadIcon className="mx-auto h-12 w-12 text-gray-400" />
                            <span className="mt-2 block text-sm font-medium text-linkedin-text">
                                Cliquez pour télécharger votre photo
                            </span>
                            <span className="block text-xs text-linkedin-text-secondary">PNG ou JPG (max. 10MB)</span>
                        </div>
                    )}
                </label>
                <input id="photo-upload" name="photo-upload" type="file" className="sr-only" accept="image/png, image/jpeg" onChange={handleFileChange} />
                {error && <p className="text-red-500 text-sm mt-2 text-center">{error}</p>}
            </div>

            <div className="mt-6">
                <button
                    onClick={handleAnalyze}
                    disabled={isLoading || !imageFile}
                    className="w-full inline-flex items-center justify-center px-4 py-2.5 border border-transparent text-base font-medium rounded-full shadow-sm text-white bg-linkedin-blue hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-linkedin-blue disabled:bg-gray-400 disabled:cursor-not-allowed transition duration-150 ease-in-out"
                >
                    {isLoading ? (
                        <LoadingSpinner />
                    ) : (
                        <>
                            <SparklesIcon className="w-5 h-5 mr-2 -ml-1" />
                            Analyser ma photo
                        </>
                    )}
                </button>
            </div>

            {output && (
                <div className="mt-6 p-4 bg-gray-50 border border-gray-200 rounded-md relative">
                    <h4 className="text-md font-semibold text-linkedin-text mb-2">Résultat de l'Analyse</h4>
                    <pre className="whitespace-pre-wrap font-sans text-sm text-linkedin-text-secondary">{output}</pre>
                    <button onClick={handleCopy} className="absolute top-2 right-2 p-1.5 rounded-md bg-gray-200 hover:bg-gray-300 text-gray-600 transition">
                        <ClipboardIcon className="h-5 w-5" />
                        <span className="sr-only">Copier le texte</span>
                    </button>
                    {copied && <span className="absolute top-10 right-2 text-xs bg-gray-800 text-white px-2 py-1 rounded">Copié!</span>}
                </div>
            )}
        </div>
    );
};
