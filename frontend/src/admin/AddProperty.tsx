import SaveIcon from "../assets/images/save-01.png";
import { useState, useRef } from "react";
import { locations } from "../data/Location";
import ImagePreview from "../components/ImagePreview";
import UploadImage from "../assets/images/Frame 136.png";
import BrowseIcon from "../assets/images/material-symbols_image-rounded.png";

interface PropertyImage {
  id: string;
  file: File;
  preview: string;
}



const AddProperty = () => {

  // All the the useState used for the AddProperty

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [propertyType, setPropertyType] = useState("");
  const [listingStatus, setListingStatus] = useState("");
  const [state, setState] = useState("");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");
  const [bedroom, setBedroom] = useState("");
  const [bathrooms, setBathrooms] = useState("");
  const [size, setSize] = useState("");
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [images, setImages] = useState<PropertyImage[]>([]);

  // use ref
  const fileInputRef = useRef<HTMLInputElement>(null);

  const roomOptions = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];


  // for image validation
  const addImages = (files: FileList) => {
    const selectedImages = Array.from(files).map((file) => ({
      id: crypto.randomUUID(),
      file: file,
      preview: URL.createObjectURL(file),
    }));

    setImages((prev) => [...prev, ...selectedImages]);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;

    if (!files) return;

    addImages(files);

    e.target.value = "";
  };



  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();

    const files = e.dataTransfer.files;

    addImages(files);
  };


    // amenities validation
  const amenities = ["Security", "Garden", "Water", "Electricity", "Gym", "Pool"];

  const handleAmenityChange = (amenity: string) => {
    setSelectedAmenities((prev) =>
      prev.includes(amenity)
        ? prev.filter((item) => item !== amenity)
        : [...prev, amenity],
    );
  };

  return (
    <div>
      <h1 className="mb-4 text-[#1A3C34] p-4 font-semibold bg-white">
        Add New Property
      </h1>

      <section className="p-4">
        <div>
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-[#1A3C34] font-semibold">Add New Property</h2>
              <p className="text-[10px]">
                Fill in the details below to list a new property
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                className="bg-[#1A3C34] text-white py-2 px-3 font-semibold rounded-lg text-[12px]"
              >
                Publish Property
              </button>

              <button
                type="button"
                className="border border-[#1A3C34] text-[12px] rounded-lg font-semibold flex items-center gap-1 p-2"
              >
                <img src={SaveIcon} alt="save-icon" />
                Save to draft
              </button>
            </div>
          </div>
        </div>

        {/* form  for the properties */}

        <form className="flex items-start gap-4 mt-4">
          <section className="flex-[1.26] min-w-0 bg-white p-6 rounded-sm">
            <h2 className="text-[#1A3C34] text-[20px] font-semibold mb-3">
              Basic Information
            </h2>

            <div className="mb-8">
              <label
                htmlFor="title"
                className="text-[#444545] font-medium text-[12px]"
              >
                Property Title
              </label>
              <input
                type="text"
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="block mt-2 w-full border border-[#E5E7EB] outline-none p-2 rounded-lg"
              />
            </div>

            <div className="mb-8">
              <label
                htmlFor="description"
                className="text-[#444545] font-medium text-[12px]"
              >
                Property Description
              </label>
              <textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="block w-full h-36 mt-2 resize-none border border-[#E5E7EB] outline-none p-2 rounded-lg"
              />
            </div>

            <div className="mb-5">
              <label
                htmlFor="price"
                className="text-[#444545] font-medium text-[12px]"
              >
                Price
              </label>
              <input
                type="number"
                placeholder="0.00"
                id="price"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                min="0"
                step="0.01"
                className="block mt-2 w-full border border-[#E5E7EB] outline-none p-2 rounded-lg placeholder:text-[#1A3C34] placeholder:font-semibold"
              />
            </div>

            <div className="flex items-center w-full gap-4 mt-8">
              <div className="flex-1 min-w-0">
                <label
                  htmlFor="propertyType"
                  className="text-[#444545] font-medium text-[12px]"
                >
                  Property Type
                </label>
                <select
                  id="propertyType"
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value)}
                  className="block mt-2 border w-full border-[#E5E7EB] p-2 rounded-lg  bg-white text-sm text-[#444545] 
                  outline-none cursor-pointer focus:border-[#1A3C34] "
                >
                  <option value="" disabled>
                    Select type
                  </option>
                  <option value="Apartment" className="bg-white text-[#444545]">
                    Apartment
                  </option>
                  <option value="Villa" className="bg-white text-[#444545]">
                    Villa
                  </option>
                  <option value="Duplex" className="bg-white text-[#444545]">
                    Duplex
                  </option>
                  <option value="Bungalow" className="bg-white text-[#444545]">
                    Bungalow
                  </option>
                  <option value="Land" className="bg-white text-[#444545]">
                    Land
                  </option>
                  <option value="Warehouse" className="bg-white text-[#444545]">
                    Warehouse
                  </option>
                </select>
              </div>

              <div className="flex-1 min-w-0">
                <label
                  htmlFor="listingStatus"
                  className="text-[#444545] font-medium text-[12px]"
                >
                  Listing Status
                </label>
                <select
                  id="listingStatus"
                  value={listingStatus}
                  onChange={(e) => setListingStatus(e.target.value)}
                  className="block mt-2 border w-full border-[#E5E7EB] p-2 rounded-lg  bg-white text-sm text-[#444545] 
                  outline-none cursor-pointer focus:border-[#1A3C34] "
                >
                  <option value="" disabled>
                    Select type
                  </option>
                  <option value="Apartment" className="bg-white text-[#444545]">
                    Sale
                  </option>
                  <option value="Villa" className="bg-white text-[#444545]">
                    Rent
                  </option>
                </select>
              </div>
            </div>

            {/* location input option */}

            <h2 className="mt-8 text-[#1A3C34] font-semibold">Location</h2>
            <div className="flex items-center w-full gap-4 mt-2 mb-8 ">
              <div className="flex-1 min-w-0">
                <label
                  htmlFor="city"
                  className="text-[#444545] font-medium text-[12px]"
                >
                  City
                </label>

                <select
                  id="city"
                  value={city}
                  disabled={!state}
                  onChange={(e) => setCity(e.target.value)}
                  className="block mt-2 border w-full border-[#E5E7EB] p-2 rounded-lg  bg-white text-sm text-[#444545] 
                  outline-none cursor-pointer focus:border-[#1A3C34] "
                >
                  <option value="" disabled>
                    Select city
                  </option>

                  {locations[state]?.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex-1 min-w-0">
                <label
                  htmlFor="state"
                  className="text-[#444545] font-medium text-[12px]"
                >
                  State
                </label>

                <select
                  id="state"
                  value={state}
                  onChange={(e) => {
                    setState(e.target.value);
                    setCity("");
                  }}
                  className="block mt-2 border w-full border-[#E5E7EB] p-2 rounded-lg  bg-white text-sm text-[#444545] 
                  outline-none cursor-pointer focus:border-[#1A3C34] "
                >
                  <option value="" disabled>
                    Select state
                  </option>

                  {Object.keys(locations).map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mb-8">
              <label
                htmlFor="address"
                className="text-[#444545] font-medium text-[12px]"
              >
                Full Address
              </label>
              <input
                type="text"
                id="address"
                placeholder="e.g  Admiralty way, lekki Phase 1"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="block mt-2 w-full border border-[#E5E7EB] outline-none p-2 rounded-lg placeholder:text-[#1A3C34] placeholder:font-semibold placeholder:text-[12px]"
              />
            </div>

            {/* property option */}

            <h2 className=" text-[#1A3C34] font-semibold">Property Details</h2>
            <div className="flex items-center w-full gap-4 mt-2 mb-8 ">
              <div className="flex-1 min-w-0">
                <label
                  htmlFor="bedrooms"
                  className="text-[#444545] font-medium text-[12px]"
                >
                  Bedrooms
                </label>

                <select
                  id="bedrooms"
                  value={bedroom}
                  onChange={(e) => setBedroom(e.target.value)}
                  className="block mt-2 border w-full border-[#E5E7EB] p-2 rounded-lg  bg-white text-sm text-[#444545] 
                  outline-none cursor-pointer focus:border-[#1A3C34] "
                >
                  <option value="" disabled></option>

                  {roomOptions.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex-1 min-w-0">
                <label
                  htmlFor="bathrooms"
                  className="text-[#444545] font-medium text-[12px]"
                >
                  Bathrooms
                </label>

                <select
                  id="bathrooms"
                  value={bathrooms}
                  onChange={(e) => setBathrooms(e.target.value)}
                  className="block mt-2 border w-full border-[#E5E7EB] p-2 rounded-lg  bg-white text-sm text-[#444545] 
                  outline-none cursor-pointer focus:border-[#1A3C34] "
                >
                  <option value="" disabled></option>

                  {roomOptions.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex-1 min-w-0">
                <label
                  htmlFor="size"
                  className="text-[#444545] font-medium text-[12px]"
                >
                  Size (sqm)
                </label>

                <input
                  type="number"
                  id="size"
                  min="1"
                  placeholder="Enter size"
                  value={size}
                  onChange={(e) => setSize(e.target.value)}
                  className="block mt-2 border w-full border-[#E5E7EB] p-2 rounded-lg  bg-white text-sm text-[#444545] 
                  outline-none cursor-pointer focus:border-[#1A3C34] "
                />
              </div>
            </div>

            <div className="flex justify-end items-center gap-2 mt-14">
              <button
                type="button"
                className="border border-[#1A3C34] text-[12px] rounded-lg font-semibold flex items-center gap-1 p-3"
              >
                <img src={SaveIcon} alt="save-icon" />
                Save to draft
              </button>

              <button
                type="button"
                className="bg-[#1A3C34] text-white p-3 font-semibold rounded-lg text-[12px]"
              >
                Publish Property
              </button>
            </div>
          </section>

          {/* upload image property session */}

          <section className="flex-1 min-w-0 bg-white px-6 py-4 rounded-sm">
            <h2 className="text-[#23272E] font-semibold text-[15px] mb-3">
              Upload Property Image
            </h2>
            <p className="text-[#536D67] text-[13px]">Property Image</p>
            <p className="text-[#536D67] text-[13px]">Property Image</p>

            <div
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              className="border border-[#75928B] flex flex-col gap-4 justify-center items-center w-full h-52 rounded-lg mt-3"
            >
              <img src={UploadImage} alt="" />
                <p className="text-center w-65 text-[12px]">Drag and drop images here or click to browse PNG, JPG up to 10MB each</p>
              <input
                type="file"
                id="propertyImages"
                accept="image/png, image/jpeg"
                multiple
                onChange={handleImageChange}
                ref={fileInputRef}
                className="hidden"
              />

              <div className="flex gap-1 rounded-md text-[12px] text-[] px-8 py-1 items-center border border-[#787879]">
                <img src={BrowseIcon} alt="" className="w-4" />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                >
                  Browse
                </button>
              </div>
            </div>

            <p className="mt-2 text-[#1A3C34] font-semibold text-[14px]">
              Uploaded Images
            </p>

            <div className="flex items-center gap-3 mt-2">
              {images.map((image) => (
                <ImagePreview
                  key={image.id}
                  preview={image.preview}
                  name={image.file.name}
                />
              ))}
            </div>

            {/* amenities */}
            <h3>Amenities</h3>
            <div className="grid grid-cols-3 gap-3 mt-3">
              {amenities.map((amenity) => (
                <label
                  key={amenity}
                  className="flex items-center gap-3 p-3
                  bg-[#F9FAFB] border border-[#E5E7EB]
                  rounded-lg cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={selectedAmenities.includes(amenity)}
                    onChange={() => handleAmenityChange(amenity)}
                    className="w-4 h-4 accent-[#1A3C34] cursor-pointer shrink-0"
                  />

                  <span className="text-sm font-medium text-[#444545]">
                    {amenity}
                  </span>
                </label>
              ))}
            </div>
          </section>
        </form>
      </section>
    </div>
  );
};

export default AddProperty;
