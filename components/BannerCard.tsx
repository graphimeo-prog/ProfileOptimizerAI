import React, { useState, useCallback } from 'react';
import { generateContentWithImage } from '../services/geminiService';
import { SparklesIcon, ClipboardIcon, UploadIcon } from './icons';

const BANNER_ANALYSIS_PROMPT = `Tu es un expert en branding et designer spécialisé sur LinkedIn. Analyse cette bannière de profil. Évalue sa qualité et son impact en te basant sur les critères suivants :
- **Clarté et Message :** Est-ce que la bannière communique clairement qui est la personne et ce qu'elle fait ? La proposition de valeur est-elle évidente ?
- **Design et Esthétique :** Évalue la composition, les couleurs, la typographie et la qualité générale de l'image. Est-ce moderne et professionnel ?
- **Cohérence de Marque :** La bannière est-elle alignée avec le titre professionnel et le secteur de la personne ?
- **Zone de la Photo de Profil :** La bannière tient-elle compte de l'emplacement de la photo de profil (en bas à gauche) ? Les informations importantes ne sont-elles pas masquées ?
- **Appel à l'action :** Y a-t-il un appel à l'action clair (site web, contact), s'il est pertinent ?

Fournis une analyse constructive avec une note sur 10, suivie de points forts et de suggestions concrètes d'amélioration sous forme de liste à puces.`;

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

export const BannerCard: React.FC = () => {
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [analysisOutput, setAnalysisOutput] = useState('');
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [analyzerError, setAnalyzerError] = useState('');
    const [copied, setCopied] = useState(false);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            if (file.size > 10 * 1024 * 1024) { // 10MB limit
                setAnalyzerError('Le fichier est trop volumineux. La taille maximale est de 10 Mo.');
                return;
            }
            setAnalyzerError('');
            setImageFile(file);
            setPreviewUrl(URL.createObjectURL(file));
        }
    };

    const handleAnalyze = useCallback(async () => {
        if (!imageFile) {
            setAnalyzerError('Veuillez d\'abord télécharger une bannière.');
            return;
        }
        setIsAnalyzing(true);
        setAnalyzerError('');
        setAnalysisOutput('');

        try {
            const base64Image = await toBase64(imageFile);
            const result = await generateContentWithImage(BANNER_ANALYSIS_PROMPT, base64Image, imageFile.type);
            setAnalysisOutput(result);
        } catch (e) {
            setAnalyzerError('Une erreur est survenue lors de l\'analyse de l\'image.');
            console.error(e);
        } finally {
            setIsAnalyzing(false);
        }
    }, [imageFile]);

    const handleCopy = () => {
        navigator.clipboard.writeText(analysisOutput);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };
    
    return (
        <div className="bg-white p-6 rounded-lg border border-linkedin-border shadow-sm">
            <div className="mt-6">
                <label htmlFor="banner-upload" className="cursor-pointer block w-full p-6 border-2 border-dashed border-gray-300 rounded-md text-center hover:border-linkedin-blue transition-colors duration-200">
                    {previewUrl ? (
                        <div className="flex flex-col items-center">
                            <img src={previewUrl} alt="Aperçu de la bannière" className="max-h-32 mx-auto" />
                            <span className="mt-4 block text-sm font-medium text-linkedin-blue">Cliquez ici pour changer de bannière</span>
                        </div>
                    ) : (
                        <div className="flex flex-col items-center">
                            <UploadIcon className="mx-auto h-12 w-12 text-gray-400" />
                            <span className="mt-2 block text-sm font-medium text-linkedin-text">Cliquez pour télécharger votre bannière</span>
                            <span className="block text-xs text-linkedin-text-secondary">PNG ou JPG (max. 10MB)</span>
                        </div>
                    )}
                </label>
                <input id="banner-upload" name="banner-upload" type="file" className="sr-only" accept="image/png, image/jpeg" onChange={handleFileChange} />
                {analyzerError && <p className="text-red-500 text-sm mt-2 text-center">{analyzerError}</p>}
                
                <div className="mt-6">
                    <button onClick={handleAnalyze} disabled={isAnalyzing || !imageFile} className="w-full inline-flex items-center justify-center px-4 py-2.5 border border-transparent text-base font-medium rounded-full shadow-sm text-white bg-linkedin-blue hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-linkedin-blue disabled:bg-gray-400 disabled:cursor-not-allowed">
                        {isAnalyzing ? <LoadingSpinner /> : <><SparklesIcon className="w-5 h-5 mr-2" />Analyser ma bannière</>}
                    </button>
                </div>

                {analysisOutput && (
                    <div className="mt-6 p-4 bg-gray-50 border border-gray-200 rounded-md relative">
                        <h4 className="text-md font-semibold text-linkedin-text mb-2">Résultat de l'Analyse</h4>
                        <pre className="whitespace-pre-wrap font-sans text-sm text-linkedin-text-secondary">{analysisOutput}</pre>
                        <button onClick={handleCopy} className="absolute top-2 right-2 p-1.5 rounded-md bg-gray-200 hover:bg-gray-300 text-gray-600 transition">
                            <ClipboardIcon className="h-5 w-5" /><span className="sr-only">Copier</span>
                        </button>
                        {copied && <span className="absolute top-10 right-2 text-xs bg-gray-800 text-white px-2 py-1 rounded">Copié!</span>}
                    </div>
                )}
            </div>
        </div>
    );
};
