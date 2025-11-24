import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import PageMeta from "../../components/common/PageMeta";
import ComponentCard from "../../components/common/ComponentCard";
import Button from "../../components/ui/button/Button";
import { Modal } from "../../components/ui/modal";
import { useModal } from "../../hooks/useModal";
import { authCheck } from "../../services/auth.service";
import { useEffect, useRef, useState } from "react";
import { getDataBrand } from "../../services/brand.service";
import { HOST_API } from "../../services/environment";
import { useDropzone } from "react-dropzone";
import BasicTableOne from "../../components/tables/BasicTables/BasicTableOne";

export default function Brand() {
  const { isOpen, openModal, closeModal } = useModal();
  const [ dataBrand, setDataBrand ] = useState([]);

    const onDrop = (acceptedFiles: File[]) => {
      console.log("Files dropped:", acceptedFiles);
      // Handle file uploads here
    };
  
    const { getRootProps, getInputProps, isDragActive } = useDropzone({
      onDrop,
      accept: {
        "image/png": [],
        "image/jpeg": [],
        "image/webp": [],
        "image/svg+xml": [],
      },
    });

  useEffect(() => {
    const checkToken = (async () => {
      await authCheck();

      const dataBrandApi: any = await getDataBrand();

      setDataBrand(dataBrandApi.data);
    });

    checkToken();
  }, []);

  return (
    <>
      <PageMeta
        title="React.js Basic Tables Dashboard | TailAdmin - Next.js Admin Dashboard Template"
        description="This is React.js Basic Tables Dashboard page for TailAdmin - React.js Tailwind CSS Admin Dashboard Template"
      />
      <PageBreadcrumb pageTitle="Basic Tables" />
      <div className="space-y-6">
        <ComponentCard title="Basic Table 1">
          <BasicTableOne />
        </ComponentCard>
      </div>
    </>
  );
}
