// Offline draft compatibility screen. Never authorizes hardware power.
export function assess(host,module){
  const issues=[];
  const isObj=x=>x!==null&&typeof x==="object"&&!Array.isArray(x);
  const validInt=x=>Number.isSafeInteger(x)&&x>0;
  if(!isObj(host)||!isObj(module))return {status:"invalid",issues:["INVALID_INPUT"],powerAuthorized:false};
  if(host.interface_version!=="0.1"||module.interface_version!=="0.1")issues.push("UNSUPPORTED_VERSION");
  if(typeof module.id!=="string"||!module.id.trim())issues.push("INVALID_ID");
  if(typeof module.profile!=="string"||!module.profile.trim()||typeof module.family!=="string")issues.push("INVALID_PROFILE");
  const profiles=Array.isArray(host.profiles)?host.profiles:[];
  const matches=profiles.filter(p=>isObj(p)&&p.id===module.profile&&p.family===module.family);
  if(matches.length!==1)issues.push("PROFILE_NOT_UNIQUE_OR_UNSUPPORTED");
  const p=matches[0];
  if(p){
    if(typeof p.native_link!=="string"||p.native_link!==module.native_link)issues.push("LINK_MISMATCH");
    if(typeof p.mechanical_key!=="string"||p.mechanical_key!==module.mechanical_key)issues.push("KEY_MISMATCH");
    if(module.family==="MEM"){
      if(!validInt(p.max_capacity_gb)||!validInt(module.capacity_gb))issues.push("CAPACITY_UNKNOWN_OR_INVALID");
      else if(module.capacity_gb>p.max_capacity_gb)issues.push("CAPACITY_EXCEEDS_PROFILE");
    }
    if(!validInt(p.max_power_mw)||!validInt(module.max_power_mw))issues.push("POWER_UNKNOWN_OR_INVALID");
    else if(module.max_power_mw>p.max_power_mw)issues.push("POWER_EXCEEDS_PROFILE");
    if(!validInt(p.voltage_mv)||!validInt(module.voltage_mv))issues.push("VOLTAGE_UNKNOWN_OR_INVALID");
    else if(module.voltage_mv!==p.voltage_mv)issues.push("VOLTAGE_MISMATCH");
  }
  return {status:issues.length?"rejected":"candidate_only",issues,powerAuthorized:false};
}
