import { useState } from "react";
import {
  DOC_TYPES,
  DOC_TYPE_LABELS,
  type DocType,
  type GenerationRequest,
} from "../../../../shared/src/contract";
import { validate, type FieldError } from "../../../../shared/src/validate";

/** Input form for COMP-INPUTFORM. */
export interface InputFormProps {
  onGenerate: (request: GenerationRequest) => void;
  pending?: boolean;
}

export function InputForm({ onGenerate, pending }: InputFormProps): JSX.Element {
  const [productTitle, setProductTitle] = useState("");
  const [productDetails, setProductDetails] = useState("");
  const [selectedTypes, setSelectedTypes] = useState<DocType[]>([]);
  const [errors, setErrors] = useState<FieldError[]>([]);

  const toggleType = (type: DocType) => {
    setSelectedTypes((current) =>
      current.includes(type)
        ? current.filter((t) => t !== type)
        : [...current, type],
    );
  };

  const submit = () => {
    const request: GenerationRequest = { productTitle, productDetails, selectedTypes };
    const result = validate(request);
    setErrors(result.errors);
    if (result.ok) onGenerate(request);
  };

  const errorFor = (field: string) => errors.find((e) => e.field === field)?.message;

  return (
    <section aria-label="Product input">
      <label>
        Product Title
        <input
          aria-label="Product Title"
          value={productTitle}
          onChange={(e) => setProductTitle(e.target.value)}
        />
      </label>
      {errorFor("productTitle") && <p role="alert">{errorFor("productTitle")}</p>}

      <label>
        Product Details
        <textarea
          aria-label="Product Details"
          value={productDetails}
          onChange={(e) => setProductDetails(e.target.value)}
        />
      </label>
      {errorFor("productDetails") && <p role="alert">{errorFor("productDetails")}</p>}

      <fieldset>
        <legend>Document types</legend>
        {DOC_TYPES.map((type) => (
          <label key={type}>
            <input
              type="checkbox"
              aria-label={DOC_TYPE_LABELS[type]}
              checked={selectedTypes.includes(type)}
              onChange={() => toggleType(type)}
            />
            {type}
          </label>
        ))}
      </fieldset>
      {errorFor("selectedTypes") && <p role="alert">{errorFor("selectedTypes")}</p>}

      <button type="button" onClick={submit} disabled={pending}>
        {pending ? "Generating…" : "Generate"}
      </button>
    </section>
  );
}
