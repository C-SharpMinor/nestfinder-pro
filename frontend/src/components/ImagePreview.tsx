

interface ImagePreviewProps {
  preview: string;
  name: string;
}

function ImagePreview({ preview, name }: ImagePreviewProps) {
  return (
    <img src={preview} alt={name} 
    className="border border-[#75928B] w-25 h-25
     rounded-lg"/>
  );
}

export default ImagePreview;