import logo from "../../assets/img/logobig.png";
import catecashBanknote from "../../assets/catecash/banknote-100.webp";
import catecashIcon from "../../assets/catecash/cat-icon.webp";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSnowflake } from "@fortawesome/free-solid-svg-icons";
import Utils from "../../utils/utils";
import APP_VERSION from "../../version";

type LogoProps = {
  onlyVersion: boolean;
  readOnly: boolean;
  chainName?: string;
};

const Logo = ({ readOnly, onlyVersion, chainName }: LogoProps) => {
  const catecash = chainName === "catecash-devnet";
  return (
    <>
      <div style={{ color: "var(--color-zingo)", fontWeight: "bold", marginTop: 5, marginBottom: 10 }}>
        {catecash ? "Catecash Devnet" : "Zingo PC"} v{APP_VERSION}
      </div>
      {!onlyVersion && (
        <div>
          {catecash && <img src={catecashIcon} width="28" alt="" style={{ borderRadius: 5, marginRight: 8 }} />}
          <img
            src={catecash ? catecashBanknote : logo}
            width={catecash ? "150" : "70"}
            alt={catecash ? "Catecash engraved banknote" : "logo"}
            style={{ borderRadius: 5, marginRight: 10 }}
          />
          {readOnly && (
            <FontAwesomeIcon
              icon={faSnowflake}
              color={Utils.getCssVariable("--color-zingo")}
              style={{ height: 30, marginBottom: 20 }}
            />
          )}
        </div>
      )}
    </>
  );
};

export default Logo;
