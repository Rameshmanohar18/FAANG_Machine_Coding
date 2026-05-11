// import React, { useMemo, useState } from "react";

// const INITIAL_SCHEMA = {
//   title: "Employee Registration",
//   readonly: false,
//   fields: [
//     {
//       id: "name",
//       label: "Full Name",
//       type: "text",
//       required: true,
//       defaultValue: "",
//     },
//     {
//       id: "email",
//       label: "Email",
//       type: "email",
//       required: true,
//       defaultValue: "",
//     },
//     {
//       id: "role",
//       label: "Role",
//       type: "select",
//       options: ["Frontend", "Backend", "DevOps", "QA"],
//       defaultValue: "Frontend",
//     },
//     {
//       id: "experience",
//       label: "Experience",
//       type: "number",
//       required: true,
//       defaultValue: 2,
//     },
//     {
//       id: "newsletter",
//       label: "Subscribe to Newsletter",
//       type: "checkbox",
//       defaultValue: true,
//     },
//   ],
// };

// export default function JsonSchemaRenderer() {
//   const [schemaText, setSchemaText] = useState(
//     JSON.stringify(INITIAL_SCHEMA, null, 2)
//   );
//   const [formData, setFormData] = useState(() => {
//     const values = {};

//     INITIAL_SCHEMA.fields.forEach((field) => {
//       values[field.id] = field.defaultValue ?? "";
//     });
//   }

//     return values;
// }
import React, { useMemo, useState } from "react";

const INITIAL_SCHEMA = {
  title: "Employee Registration",
  readonly: false,
  fields: [
    {
      id: "name",
      label: "Full Name",
      type: "text",
      required: true,
      defaultValue: "",
    },
    {
      id: "email",
      label: "Email",
      type: "email",
      required: true,
      defaultValue: "",
    },
    {
      id: "role",
      label: "Role",
      type: "select",
      options: ["Frontend", "Backend", "DevOps", "QA"],
      defaultValue: "Frontend",
    },
    {
      id: "experience",
      label: "Experience",
      type: "number",
      required: true,
      defaultValue: 2,
    },
    {
      id: "newsletter",
      label: "Subscribe to Newsletter",
      type: "checkbox",
      defaultValue: true,
    },
  ],
};

export default function JsonSchemaRenderer() {
  // JSON Editor
  const [schemaText, setSchemaText] = useState(
    JSON.stringify(INITIAL_SCHEMA, null, 2)
  );

  // Parse schema safely
  const schema = useMemo(() => {
    try {
      return JSON.parse(schemaText);
    } catch {
      return null;
    }
  }, [schemaText]);

  // ✅ Correct formData initialization
  const [formData, setFormData] = useState(() => {
    const values = {};
    INITIAL_SCHEMA.fields.forEach((field) => {
      values[field.id] = field.defaultValue ?? "";
    });
    return values;
  });

  const handleChange = (id, value) => {
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  if (!schema) return <div>Invalid JSON Schema</div>;

  return (
    <div style={{ display: "flex", gap: 20 }}>
      {/* JSON Editor */}
      <textarea
        rows={20}
        cols={40}
        value={schemaText}
        onChange={(e) => setSchemaText(e.target.value)}
      />

      {/* Dynamic Form */}
      <div>
        <h2>{schema.title}</h2>

        {schema.fields.map((field) => {
          const value = formData[field.id];

          switch (field.type) {
            case "text":
            case "email":
            case "number":
              return (
                <div key={field.id}>
                  <label>{field.label}</label>
                  <input
                    type={field.type}
                    value={value}
                    required={field.required}
                    readOnly={schema.readonly}
                    onChange={(e) =>
                      handleChange(field.id, e.target.value)
                    }
                  />
                </div>
              );

            case "select":
              return (
                <div key={field.id}>
                  <label>{field.label}</label>
                  <select
                    value={value}
                    onChange={(e) =>
                      handleChange(field.id, e.target.value)
                    }
                  >
                    {field.options.map((opt) => (
                      <option key={opt}>{opt}</option>
                    ))}
                  </select>
                </div>
              );

            case "checkbox":
              return (
                <div key={field.id}>
                  <label>
                    <input
                      type="checkbox"
                      checked={value}
                      onChange={(e) =>
                        handleChange(field.id, e.target.checked)
                      }
                    />
                    {field.label}
                  </label>
                </div>
              );

            default:
              return null;
          }
        })}

        <pre>{JSON.stringify(formData, null, 2)}</pre>
      </div>
    </div>
  );
}