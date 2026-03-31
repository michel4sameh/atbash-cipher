export function encode(plainText: string): string 
{
  plainText.toLowerCase();
  plainText = plainText.replace(/[^a-z0-9]/g,"");
  let ret = "";
  let distance = 0;

  for (let i = 0; i < plainText.length; i++)
  {
    if (i > 0 && i%6 == 0)
      ret += " ";
    
    if (/^\d$/.test(plainText.charAt(i))) 
      continue;
      
      distance = plainText.charAt(i) - 'a'.charCodeAt(0);
      ret += String.fromCharCode('z'.charCodeAt(0)- distance);
  }

  return ret.trim();
  
}

export function decode(cipherText: string): string 
{
  cipherText = cipherText.replace(/\s/g,"");
  let ret = "";
  let distance = 0;
  
  for (let i = 0; i < plainText.length; i++)
  {
    if (/^\d$/.test(plainText.charAt(i))) 
      continue;
      
      distance = 'z'.charCodeAt(0) - plainText.charAt(i);
      ret += String.fromCharCode('a'.charCodeAt(0) + distance);
  }
  
  return ret.trim();
  
}
