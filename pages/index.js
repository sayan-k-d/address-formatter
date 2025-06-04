import styles from "@/styles/Address.module.css";
import AddressPreview from "./AddressPreview";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Home() {
  return (
    <>
      <div>
        <AddressPreview styles={styles} />
      </div>
    </>
  );
}
