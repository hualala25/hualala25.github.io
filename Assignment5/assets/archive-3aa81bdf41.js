function contactShadow(){
 const n=128,data=new Uint8Array(n*n*4);
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
  let u=(2*x/n-1)*1.55,v=(2*y/n-1)*1.65,r=Math.pow(u**4+v**4,.25);
  const i=(y*n+x)*4;data[i]=55;data[i+1]=42;data[i+2]=37;data[i+3]=Math.round(80*Math.exp(-2.9*r**4))
 }
 let tex=new THREE.DataTexture(data,n,n);tex.magFilter=tex.minFilter=THREE.LinearFilter;tex.needsUpdate=true;
 let pad=new THREE.Mesh(new THREE.PlaneGeometry(5.35,2.55),new THREE.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,toneMapped:false}));pad.rotation.x=-Math.PI/2;pad.position.y=-.03;scene.add(pad)
}
// Shared tileable relief: each yarn goes over, then under the crossing yarn.
const grainMaps=new Map();
function grain(kind){
 if(kind==='cloth'){
 if(grainMaps.has(kind))return grainMaps.get(kind);
 const mono=atob("4///7xgAALX/rOb/////////////jwQAAAAEL0mAw8ypvcm4uMm9qczDgEkvBAAAAASP/////////////+as/7UAABjv///jpuDs75UAAAD/////////////7HgAAAAAG16Mnpu17Oavj4ySkoyPr+bstZuejF4bAAAAAHjs/////////////wAAAJXv7OCm5v////8yAABm////////75svAAAAACdbkrXAz8zP9+zMsrXV1bWyzOz3z8zPwLWSWycAAAAAL5vv////////ZgAAMv/////mtfL97/qPAAAAyf////SJDwAAAAAAXqCputLj7+bJ5vLDnqnAwKmew/Lmyebv49K6qaBeAAAAAAAPifT////JAAAAj/rv/fK1veb/////QQAABO//1R4AAAAAACyDw9jGvdjp5tK40t2jfpi9vZh+o93SuNLm6di9xtjDgywAAAAAAB7V/+8EAABB/////+a94PT/////2AAAAAAYAAAAAAAsYcP0////7/////3v+vfDm8Ds7MCbw/f67/3////v////9MNhLAAAAAAAGAAAAADY//////Tgo7jj1aO1/88AAAAAAAAHOH6mr+///////////8+94MaGbJjDw5hshsbgvc///////////++vpn44BwAAAAAAAM//taPV47ijwOD9+uPA///DAAAAXoB4ic/dr7rp//3AuM/V2K+g1dKjnrjJybieo9LVoK/Y1c+4wP3/6bqv3c+JeIBeAAAAw///wOP6/eDAz+b0/eCv3f//zIm99OzD4////9jm///S1env+tXD4Oa6nrjPz7ieuubgw9X67+nV0v//5tj////jw+z0vYnM///dr+D99ObPqaa45tWy4/////////fm/////+D9//faw9LawI+VrLWAb6zJyaxvgLWslY/A2tLD2vf//eD/////5vf////////jstXmuKap2rq449KpzPf/+snS49W61f/gsrXm7+zJuuDdm4+vtbqmpszY2Mymprq1r4+b3eC6yezv5rWy4P/VutXj0sn6//fMqdLjuLrawJiVw6mAvf3/5r3S//rV6f/jw8nD3eOsntXJlZWmvcmVe6a9vaZ7lcm9ppWVydWerOPdw8nD4//p1fr/0r3m//29gKnDlZjAtbqvwKmJ0v//5szV4Ni6vdK9rJuSo7iVjK+gjIyPssaVb5jMzJhvlcayj4yMoK+MlbijkpusvdK9utjg1czm///SianAr7q1vca4z6N+ntjgwL3D0tivrN3Purq1wNWymKOpoJ6er8O9oKzAwKygvcOvnp6gqaOYstXAtbq6z92sr9jSw73A4NiefqPPuMa9oKCM2Lhvg+Dvvaa99+Ogo9q9noyVxtKMaZuyjHh+lbimhqbGxqaGpriVfniMsptpjNLGlYyevdqjoOP3vaa97+CDb7jYjKCg2Mmjz7VsfszPpome48OSprrAw7Ks0tWJfsDPo5WeuOO9ksDV1cCSveO4npWjz8B+idXSrLLDwLqmksPjnommz8x+bLXPo8nYtY+VyaZyibjJqY+SydKpo8bdyamgr8Cyqa+vtb2guNKbaaC9vaBpm9K4oL21r6+pssCvoKnJ3cajqdLJko+pybiJcqbJlY+1g2aY4Lh+ks/anoaMzNKDfsDVj2yDrMOmkpWmtaZ7r8mVfr3V1b1+lcmve6a1ppWSpsOsg2yP1cB+g9LMjIae2s+SfrjgmGaDuoyV1bhpeMPMiYamzNKej8PpxpWgzM+Mb6PYxpiJuM+so8/AwM+jrM+4iZjG2KNvjM/MoJXG6cOPntLMpoaJzMN4abjVlYy6unh4ybJ4jMzSlYaYw9Wge6bjxnh1r72AbKDJuoyAqdKggKm4uKmAoNKpgIy6yaBsgL2vdXjG46Z7oNXDmIaV0syMeLLJeHi6tXuM3b1+j8DVo4CDw9h+crXVrHt+oK+Me5W6qYN7ps+SeLLS0rJ4ks+me4OpupV7jK+gfnus1bVyftjDg4Cj1cCPfr3djHu1r3uV1axheLrjrIOGyeOSgJ7AtYaGoKl1ZqPDr4ZyqdWedZu9vZt1ntWpcoavw6Nmdamghoa1wJ6AkuPJhoOs47p4YazVlXuvsn6Y2L2GjMbgrIaJyeajgJjPyYmDw9WDZKzSxoNytemsco/JyY9yrOm1coPG0qxkg9XDg4nJz5iAo+bJiYas4MaMhr3YmH6ypoCg48+PgMDmr4aJuNWYb6zYwHuAoM+bZp7JwHhvteCYeLrV1bp4mOC1b3jAyZ5mm8+ggHvA2KxvmNW4iYav5sCAj8/joICmr2+J4MZ+crjssoyVtd2mbJXVvYN1qdKPabLSwIB+rN2vgKC9vaCAr92sfoDA0rJpj9KpdYO91ZVspt21lYyy7LhyfsbgiW+vwH5+xs+Jg6zjuoyMstqjb5XSyYByuMaPcqDDvYl+qeCmcp7Gxp5ypuCpfom9w6Byj8a4coDJ0pVvo9qyjIy646yDic/Gfn7AzH54vcaPjKnpw4aJuNqjcozGz4N4vcOeg57S0o+MuuaPYaDPz6Bhj+a6jI/S0p6DnsO9eIPPxoxyo9q4iYbD6amMj8a9eH7Mum9yw8OGg6zsyYaJutqmfozD2IZvvdWVgK/gyYmYvc+Sb5Wvr5Vvks+9mInJ4K+AldW9b4bYw4x+ptq6iYbJ7KyDhsPDcm+6um9mtdWejKndwIyDsuCyjJva3YN+wNWeg7LVupKvxt2yo8DDw8Cjst3Gr5K61bKDntXAfoPd2puMsuCyg4zA3amMntW1Zm+6z4Bbr92vm57Sz56Mr+CphpXV3YOMuM/DnqPMw5igtd2eg7XAwLWDnt21oJjDzKOew8+4jIPd1ZWGqeCvjJ7P0p6br92vW4DPxnhbveCgho/Mz5KAmM+bg6bJz357uNrPkpXMw4yYtcmMm8m1tcmbjMm1mIzDzJWSz9q4e37PyaaDm8+YgJLPzI+GoOC9W3jGvYBess+Se5vSz56Mm9XDprXMzIB+ut3MiaDPybK1qZ6YzMmPj8nMmJ6ptbLJz6CJzN26foDMzLWmw9WbjJ7P0pt7ks+yXoC92rKAoNjDoKC9z8Cym9XYg2Sb1aaAm8bPoKa91bWSm7WjiV6AgF6Jo7WbkrXVvaagz8abgKbVm2SD2NWbssDPvaCgw9iggLLa2I9khtrDeFKS2Kxye93pfkav/7VSacPahmy97Jg+mPq4J1Ly8lInuPqYPpjsvWyG2sNpUrX/r0Z+6d17cqzYklJ4w9qGZI/Y97Vepv/VYWbP/6BVm///o2Tg/6xJr//9lYny/4Mej/ejHpj//5geo/ePHoP/8omV/f+vSaz/4GSj//+bVaD/z2Zh1f+mXrX3/89puP+9T4Py5nhMpu/mgGHG8oxSvdWpcpLjz4Bmks+MW8Dv78BbjM+SZoDP45JyqdW9UozyxmGA5u+mTHjm8oNPvf+4ac//tZV1oKl+ZHi1sn5+o6+6rJWszKCJw8OyqZ69wL3Gw8OVmMbDw8aYlcPDxr3AvZ6pssPDiaDMrJWsuq+jfn6ytXhkfqmgdZW1tbK1urW6vayyzNK9uMDS4Ma1zMCmuMDMr3KSsq+VoL2PdZ6ysp51j72gla+yknKvzMC4psDMtcbg0sC4vdLMsqy9urW6tbK1w72Vkq/JqXWPybqAg6mykn6YtayPm73Am4yyurKVqbqYibXMzLWJmLqplbK6soybwL2bj6y1mH6SsqmDgLrJj3Wpya+Slb3DqamMjLXPnoav0rh1hsDGmICy0sy40ubJqcbaybijw8mbm8zp6cybm8nDo7jJ2sapyebSuMzSsoCYxsCGdbjSr4aez7WMjKmpwM/GssDPuKbD3cOYoMbaqYObuqaGqayeo6yypoZ1np5pe8bJycZ7aZ6edYamsqyjnqyphqa6m4Op2sagmMPdw6a4z8Cyxs/AqcO1hpu6o3J4rKaGfpvAtZKpvaOYusnPw6O10rKgwL2VqeDPz+Cplb3AoLLStaPDz8m6mKO9qZK1wJt+hqaseHKjupuGtcOpvdiehrjSuJWm0sOblbjdz6nA0rK4w8zdxoyp1aCDurqMmL3AwL2YjLq6g6DVqYzG3czDuLLSwKnP3biVm8PSppW40riGnti9w69+jL3PtZus1bqAj73PmHKMrKCSkqbDtYmpw5VyuL2ej6O9vaOPnr24cpXDqYm1w6aSkqCsjHKYz72PgLrVrJu1z72Mfq/DknVslbjGrI+j0s+ytczMoIypzMOsusDMxqnAz6aVyc+4mKnPz6mYuM/JlabPwKnGzMC6rMPMqYygzMy1ss/So4+sxriVbHWSurK4tbrVsoabycavqbjAr6PA0qx+o6avr4abrIyAo557b4yysoxve56jgIysm4avr6ajfqzSwKOvwLipr8bJm4ay1bq1uLK6kr2gdZjGo3KGwLiMkqa9r6PDxo+DvcnSzKmvw7Weo6CYr7rDw7qvmKCjnrXDr6nM0sm9g4/Gw6OvvaaSjLjAhnKjxph1oL2Sr8yvkq/YyammxsmsrMPSybq4ya+gvd3arI+1z7KGoLKesrivr7iynrKghrLPtY+s2t29oK/JuLrJ0sOsrMnGpqnJ2K+Sr8yvw8ysjJXGw4Npm7iVhqbMuIZ7o6+DicCsdYC4zJ6JwMOMm73Jyb2bjMPAiZ7MuIB1rMCJg6+je4a4zKaGlbibaYPDxpWMrMzDo6yPco/Dr3VsqbqbmLLaxpWbzNqjm8nAoKC4wKym0s+glb3V1b2VoM/SpqzAuKCgwMmbo9rMm5XG2rKYm7qpbHWvw49yj6yjw8myoLXJrH6JxsOmoK/VwJ6g0sN7frjAoICbvZuJr7KMj6m4uKmPjLKviZu9m4CgwLh+e8PSoJ7A1a+gpsPGiX6sybWgssnDqbWpprK6nnKAtcamg5jMwJiYuLKbps/AlY+vya+Mr8Cjr8DPz8Cvo8CvjK/Jr4+VwM+mm7K4mJjAzJiDpsa1gHKeurKmqbWpwMzMvcDaxp6gxsmpiabMw6abtcO6rK+jmJWjuJV1qcOSlam4uKmVksOpdZW4o5WYo6+susO1m6bDzKaJqcnGoJ7G2sC9zMzAwMO9pq/MvYmAo55+e5i6mG+Ar7WVhoaeppistaaguMCYnrLAwLKemMC4oKa1rJimnoaGlbWvgG+Yuph7fp6jgIm9zK+mvcPAoKmjj6C9rIyVvcC1r7rVwJus1cmysr3VupK1w6+murKPm7LPz7Kbj7K6pq/DtZK61b2yssnVrJvA1bqvtcC9lYysvaCPo6mgw8/DtcDMwLXD2trSvbjSw5uYycabibXYo2mSqYN1npt1foy9vYx+dZuedYOpkmmj2LWJm8bJmJvD0ri90traw7XAzMC1w8/DoKCShpWsnoODo56Dfo+yo3WDuMmehrXYupW6z6ypz8y1uLXJybW4tczPqazPupW62LWGnsm4g3Wjso9+g56jg4OerJWGkqCgsq+jm6zJtYaGtb2vo7XJspWjydKymLLGr566wJ6ewK+jrJ6VlZ6so6/Anp7Aup6vxrKYstLJo5WyybWjr721hoa1yaybo6+yqbWpoL3atYyew9jSoKDGr3uGvcmme5WyqaC6upWVuLimsqCbm6Cypri4lZW6uqCpspV7psm9hnuvxqCg0tjDnoy12r2gqbWpo7qynr3YuKy9yeDgsqbVwH6m7OCedazVwKC6zKaSsrqmoJKsrJKgprqykqbMuqDA1ax1nuDspn7A1aay4ODJvay42L2esrqjwNLPtcnSybjApp66qabAqWye1aN4gLXPo3Kew6+Sr8CppqzMzKymqcCvkq/DnnKjz7WAeKPVnmypwKapup6mwLjJ0sm1z9LAkpuee4Cgm4aJhpKbmKCenomeuqCgssDGpo+11cCy0sOmrLjGxrispsPSssDVtY+mxsCyoKC6nomenqCYm5KGiYaboIB7npuSo7W4kpi9vaayssbMw8DGz7qpw8CvrKy4r5uvupWDtZt1g4+YmI+DdZu1g5W6r5uvuKysr8DDqbrPxsDDzMaysqa9vZiSuLWjusm9qabAuK+vla+1kommr4Z7sqmPj569tY+1yaOgw7WpuL3MzL24qbXDoKPJtY+1vZ6Pj6mye4avpomSta+Vr6+4wKapvcm6r7i1pqa4o5WgmLWykpivsn6Y1cOjo7jPxrLGzLWvuqmbpq+9va+mm6m6r7XMxrLGz7ijo8PVmH6yr5iSsrWYoJWjuKamtbivw9LSvbXJrIOJm8O9nqOpmGyS0r2VlbXDso+eqZuPnpWJnqm6uqmeiZWej5upno+yw7WVlb3SkmyYqaOevcObiYOsybW90tLDrMDJqZ66r56Dhrq6nqaytY+PxrWbpsnGm36mw7KjuL2prLK6urKsqb24o7LDpn6bxsmmm7XGj4+1sqaeurqGg56vup6pycCsprXDqaC4uLqjj73Go7LAw6OSr6+mqbWymIa60rKMr7ibm5uenpubm7ivjLLSuoaYsrWppq+vkqPDwLKjxr2Po7q4uKCpw7WmprXDqaC4uLqjj73Go7LAw6OSr6+mqbWymIa60rKMr7ibm5uenpubm7ivjLLSuoaYsrWppq+vkqPDwLKjxr2Po7q4uKCpw7WmrMDJqZ66r56Dhrq6nqaytY+PxrWbpsnGm36mw7KjuL2prLK6urKsqb24o7LDpn6bxsmmm7XGj4+1sqaeurqGg56vup6pycCsw9LSvbXJrIOJm8O9nqOpmGyS0r2VlbXDso+eqZuPnpWJnqm6uqmeiZWej5upno+yw7WVlb3SkmyYqaOevcObiYOsybW90tLDr7i1pqa4o5WgmLWykpivsn6Y1cOjo7jPxrLGzLWvuqmbpq+9va+mm6m6r7XMxrLGz7ijo8PVmH6yr5iSsrWYoJWjuKamtbivusm9qabAuK+vla+1kommr4Z7sqmPj569tY+1yaOgw7WpuL3MzL24qbXDoKPJtY+1vZ6Pj6mye4avpomSta+Vr6+4wKapvcm6o7W4kpi9vaayssbMw8DGz7qpw8CvrKy4r5uvupWDtZt1g4+YmI+DdZu1g5W6r5uvuKysr8DDqbrPxsDDzMaysqa9vZiSuLWjkpuee4Cgm4aJhpKbmKCenomeuqCgssDGpo+11cCy0sOmrLjGxrispsPSssDVtY+mxsCyoKC6nomenqCYm5KGiYaboIB7npuSwNLPtcnSybjApp66qabAqWye1aN4gLXPo3Kew6+Sr8CppqzMzKymqcCvkq/DnnKjz7WAeKPVnmypwKapup6mwLjJ0sm1z9LAo7qynr3YuKy9yeDgsqbVwH6m7OCedazVwKC6zKaSsrqmoJKsrJKgprqykqbMuqDA1ax1nuDspn7A1aay4ODJvay42L2esrqjqbWpoL3atYyew9jSoKDGr3uGvcmme5WyqaC6upWVuLimsqCbm6Cypri4lZW6uqCpspV7psm9hnuvxqCg0tjDnoy12r2gqbWpsq+jm6zJtYaGtb2vo7XJspWjydKymLLGr566wJ6ewK+jrJ6VlZ6so6/Anp7Aup6vxrKYstLJo5WyybWjr721hoa1yaybo6+yoKCShpWsnoODo56Dfo+yo3WDuMmehrXYupW6z6ypz8y1uLXJybW4tczPqazPupW62LWGnsm4g3Wjso9+g56jg4OerJWGkqCgw8/DtcDMwLXD2trSvbjSw5uYycabibXYo2mSqYN1npt1foy9vYx+dZuedYOpkmmj2LWJm8bJmJvD0ri90traw7XAzMC1w8/DoKmjj6C9rIyVvcC1r7rVwJus1cmysr3VupK1w6+murKPm7LPz7Kbj7K6pq/DtZK61b2yssnVrJvA1bqvtcC9lYysvaCPo6mgwMO9pq/MvYmAo55+e5i6mG+Ar7WVhoaeppistaaguMCYnrLAwLKemMC4oKa1rJimnoaGlbWvgG+Yuph7fp6jgIm9zK+mvcPAwMzMvcDaxp6gxsmpiabMw6abtcO6rK+jmJWjuJV1qcOSlam4uKmVksOpdZW4o5WYo6+susO1m6bDzKaJqcnGoJ7G2sC9zMzAqbWpprK6nnKAtcamg5jMwJiYuLKbps/AlY+vya+Mr8Cjr8DPz8Cvo8CvjK/Jr4+VwM+mm7K4mJjAzJiDpsa1gHKeurKmqbWpw8myoLXJrH6JxsOmoK/VwJ6g0sN7frjAoICbvZuJr7KMj6m4uKmPjLKviZu9m4CgwLh+e8PSoJ7A1a+gpsPGiX6sybWgssnDo6yPco/Dr3VsqbqbmLLaxpWbzNqjm8nAoKC4wKym0s+glb3V1b2VoM/SpqzAuKCgwMmbo9rMm5XG2rKYm7qpbHWvw49yj6yjw8ysjJXGw4Npm7iVhqbMuIZ7o6+DicCsdYC4zJ6JwMOMm73Jyb2bjMPAiZ7MuIB1rMCJg6+je4a4zKaGlbibaYPDxpWMrMzDr8yvkq/YyammxsmsrMPSybq4ya+gvd3arI+1z7KGoLKesrivr7iynrKghrLPtY+s2t29oK/JuLrJ0sOsrMnGpqnJ2K+Sr8yvkr2gdZjGo3KGwLiMkqa9r6PDxo+DvcnSzKmvw7Weo6CYr7rDw7qvmKCjnrXDr6nM0sm9g4/Gw6OvvaaSjLjAhnKjxph1oL2SurK4tbrVsoabycavqbjAr6PA0qx+o6avr4abrIyAo557b4yysoxve56jgIysm4avr6ajfqzSwKOvwLipr8bJm4ay1bq1uLK6knVslbjGrI+j0s+ytczMoIypzMOsusDMxqnAz6aVyc+4mKnPz6mYuM/JlabPwKnGzMC6rMPMqYygzMy1ss/So4+sxriVbHWSw69+jL3PtZus1bqAj73PmHKMrKCSkqbDtYmpw5VyuL2ej6O9vaOPnr24cpXDqYm1w6aSkqCsjHKYz72PgLrVrJu1z72Mfq/DvdiehrjSuJWm0sOblbjdz6nA0rK4w8zdxoyp1aCDurqMmL3AwL2YjLq6g6DVqYzG3czDuLLSwKnP3biVm8PSppW40riGnti9qcO1hpu6o3J4rKaGfpvAtZKpvaOYusnPw6O10rKgwL2VqeDPz+Cplb3AoLLStaPDz8m6mKO9qZK1wJt+hqaseHKjupuGtcOpwM/GssDPuKbD3cOYoMbaqYObuqaGqayeo6yypoZ1np5pe8bJycZ7aZ6edYamsqyjnqyphqa6m4Op2sagmMPdw6a4z8Cyxs/AqamMjLXPnoav0rh1hsDGmICy0sy40ubJqcbaybijw8mbm8zp6cybm8nDo7jJ2sapyebSuMzSsoCYxsCGdbjSr4aez7WMjKmpw72Vkq/JqXWPybqAg6mykn6YtayPm73Am4yyurKVqbqYibXMzLWJmLqplbK6soybwL2bj6y1mH6SsqmDgLrJj3Wpya+Slb3DtbK1urW6vayyzNK9uMDS4Ma1zMCmuMDMr3KSsq+VoL2PdZ6ysp51j72gla+yknKvzMC4psDMtcbg0sC4vdLMsqy9urW6tbK1tZV1oKl+ZHi1sn5+o6+6rJWszKCJw8OyqZ69wL3Gw8OVmMbDw8aYlcPDxr3AvZ6pssPDiaDMrJWsuq+jfn6ytXhkfqmgdZW1/89puP+9T4Py5nhMpu/mgGHG8oxSvdWpcpLjz4Bmks+MW8Dv78BbjM+SZoDP45JyqdW9UozyxmGA5u+mTHjm8oNPvf+4ac//97Vepv/VYWbP/6BVm///o2Tg/6xJr//9lYny/4Mej/ejHpj//5geo/ePHoP/8omV/f+vSaz/4GSj//+bVaD/z2Zh1f+mXrX32I9khtrDeFKS2Kxye93pfkav/7VSacPahmy97Jg+mPq4J1Ly8lInuPqYPpjsvWyG2sNpUrX/r0Z+6d17cqzYklJ4w9qGZI/Y2rKAoNjDoKC9z8Cym9XYg2Sb1aaAm8bPoKa91bWSm7WjiV6AgF6Jo7WbkrXVvaagz8abgKbVm2SD2NWbssDPvaCgw9iggLLavYBess+Se5vSz56Mm9XDprXMzIB+ut3MiaDPybK1qZ6YzMmPj8nMmJ6ptbLJz6CJzN26foDMzLWmw9WbjJ7P0pt7ks+yXoC9xnhbveCgho/Mz5KAmM+bg6bJz357uNrPkpXMw4yYtcmMm8m1tcmbjMm1mIzDzJWSz9q4e37PyaaDm8+YgJLPzI+GoOC9W3jGz4Bbr92vm57Sz56Mr+CphpXV3YOMuM/DnqPMw5igtd2eg7XAwLWDnt21oJjDzKOew8+4jIPd1ZWGqeCvjJ7P0p6br92vW4DPum9mtdWejKndwIyDsuCyjJva3YN+wNWeg7LVupKvxt2yo8DDw8Cjst3Gr5K61bKDntXAfoPd2puMsuCyg4zA3amMntW1Zm+6um9yw8OGg6zsyYaJutqmfozD2IZvvdWVgK/gyYmYvc+Sb5Wvr5Vvks+9mInJ4K+AldW9b4bYw4x+ptq6iYbJ7KyDhsPDcm+6zH54vcaPjKnpw4aJuNqjcozGz4N4vcOeg57S0o+MuuaPYaDPz6Bhj+a6jI/S0p6DnsO9eIPPxoxyo9q4iYbD6amMj8a9eH7MwH5+xs+Jg6zjuoyMstqjb5XSyYByuMaPcqDDvYl+qeCmcp7Gxp5ypuCpfom9w6Byj8a4coDJ0pVvo9qyjIy646yDic/Gfn7Ar2+J4MZ+crjssoyVtd2mbJXVvYN1qdKPabLSwIB+rN2vgKC9vaCAr92sfoDA0rJpj9KpdYO91ZVspt21lYyy7LhyfsbgiW+vpoCg48+PgMDmr4aJuNWYb6zYwHuAoM+bZp7JwHhvteCYeLrV1bp4mOC1b3jAyZ5mm8+ggHvA2KxvmNW4iYav5sCAj8/joICmsn6Y2L2GjMbgrIaJyeajgJjPyYmDw9WDZKzSxoNytemsco/JyY9yrOm1coPG0qxkg9XDg4nJz5iAo+bJiYas4MaMhr3YmH6yr3uV1axheLrjrIOGyeOSgJ7AtYaGoKl1ZqPDr4ZyqdWedZu9vZt1ntWpcoavw6Nmdamghoa1wJ6AkuPJhoOs47p4YazVlXuvtXuM3b1+j8DVo4CDw9h+crXVrHt+oK+Me5W6qYN7ps+SeLLS0rJ4ks+me4OpupV7jK+gfnus1bVyftjDg4Cj1cCPfr3djHu1unh4ybJ4jMzSlYaYw9Wge6bjxnh1r72AbKDJuoyAqdKggKm4uKmAoNKpgIy6yaBsgL2vdXjG46Z7oNXDmIaV0syMeLLJeHi6uoyV1bhpeMPMiYamzNKej8PpxpWgzM+Mb6PYxpiJuM+so8/AwM+jrM+4iZjG2KNvjM/MoJXG6cOPntLMpoaJzMN4abjVlYy6g2aY4Lh+ks/anoaMzNKDfsDVj2yDrMOmkpWmtaZ7r8mVfr3V1b1+lcmve6a1ppWSpsOsg2yP1cB+g9LMjIae2s+SfrjgmGaDtY+VyaZyibjJqY+SydKpo8bdyamgr8Cyqa+vtb2guNKbaaC9vaBpm9K4oL21r6+pssCvoKnJ3cajqdLJko+pybiJcqbJlY+12Mmjz7VsfszPpome48OSprrAw7Ks0tWJfsDPo5WeuOO9ksDV1cCSveO4npWjz8B+idXSrLLDwLqmksPjnommz8x+bLXPo8nYoKCM2Lhvg+Dvvaa99+Ogo9q9noyVxtKMaZuyjHh+lbimhqbGxqaGpriVfniMsptpjNLGlYyevdqjoOP3vaa97+CDb7jYjKCgvca4z6N+ntjgwL3D0tivrN3Purq1wNWymKOpoJ6er8O9oKzAwKygvcOvnp6gqaOYstXAtbq6z92sr9jSw73A4NiefqPPuMa9tbqvwKmJ0v//5szV4Ni6vdK9rJuSo7iVjK+gjIyPssaVb5jMzJhvlcayj4yMoK+MlbijkpusvdK9utjg1czm///SianAr7q1wJiVw6mAvf3/5r3S//rV6f/jw8nD3eOsntXJlZWmvcmVe6a9vaZ7lcm9ppWVydWerOPdw8nD4//p1fr/0r3m//29gKnDlZjA2rq449KpzPf/+snS49W61f/gsrXm7+zJuuDdm4+vtbqmpszY2Mymprq1r4+b3eC6yezv5rWy4P/VutXj0sn6//fMqdLjuLraqaa45tWy4/////////fm/////+D9//faw9LawI+VrLWAb6zJyaxvgLWslY/A2tLD2vf//eD/////5vf////////jstXmuKapz+b0/eCv3f//zIm99OzD4////9jm///S1env+tXD4Oa6nrjPz7ieuubgw9X67+nV0v//5tj////jw+z0vYnM///dr+D99ObPwOD9+uPA///DAAAAXoB4ic/dr7rp//3AuM/V2K+g1dKjnrjJybieo9LVoK/Y1c+4wP3/6bqv3c+JeIBeAAAAw///wOP6/eDAo7jj1aO1/88AAAAAAAAHOH6mr+///////////8+94MaGbJjDw5hshsbgvc///////////++vpn44BwAAAAAAAM//taPV47ij4PT/////2AAAAAAYAAAAAAAsYcP0////7/////3v+vfDm8Ds7MCbw/f67/3////v////9MNhLAAAAAAAGAAAAADY//////Tgveb/////QQAABO//1R4AAAAAACyDw9jGvdjp5tK40t2jfpi9vZh+o93SuNLm6di9xtjDgywAAAAAAB7V/+8EAABB/////+a9tfL97/qPAAAAyf////SJDwAAAAAAXqCputLj7+bJ5vLDnqnAwKmew/Lmyebv49K6qaBeAAAAAAAPifT////JAAAAj/rv/fK15v////8yAABm////////75svAAAAACdbkrXAz8zP9+zMsrXV1bWyzOz3z8zPwLWSWycAAAAAL5vv////////ZgAAMv/////mpuDs75UAAAD/////////////7HgAAAAAG16Mnpu17Oavj4ySkoyPr+bstZuejF4bAAAAAHjs/////////////wAAAJXv7OCm4///7xgAALX/rOb/////////////jwQAAAAEL0mAw8ypvcm4uMm9qczDgEkvBAAAAASP/////////////+as/7UAABjv///j"),pixels=new Uint8Array(128*256*4);
 for(let y=0;y<256;y++)for(let x=0;x<128;x++){let a=mono.charCodeAt(Math.floor(y*136/256)*72+Math.floor(x*72/128)),i=(y*128+x)*4;pixels.set([a,a,a,255],i)}
 const t=new THREE.DataTexture(pixels,128,256);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(13,5);t.minFilter=THREE.LinearMipMapLinearFilter;t.magFilter=THREE.LinearFilter;t.generateMipmaps=true;t.needsUpdate=true;grainMaps.set(kind,t);return t}
 if(grainMaps.has(kind))return grainMaps.get(kind);
 const n=192,pixels=new Uint8Array(n*n*4);let seed=409;
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
  seed=(1664525*seed+1013904223)>>>0;
  let random=seed/4294967296-.5,tx=(x%8-3.5)/4,ty=(y%8-3.5)/4;
  let over=((x>>3)+(y>>3))%2,thread=Math.sqrt(Math.max(0,1-(over?tx:ty)**2));
  let val=kind==='cloth'?60+146*thread+18*random:kind==='paper'?156+35*random+7*Math.cos(y*.27+x*.09):150+23*random+17*Math.sin(y*2.2);
  let i=4*(y*n+x);pixels[i]=pixels[i+1]=pixels[i+2]=val;pixels[i+3]=255
 }
 let t=new THREE.DataTexture(pixels,n,n);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(kind==='cloth'?9:4,kind==='cloth'?5:3);t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipMapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true;grainMaps.set(kind,t);return t
}
function studioReflections(){
 const w=128,h=64,p=new Uint8Array(w*h*4);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){let u=x/w,v=y/h;
 let window=u>.53&&u<.76&&v>.51&&v<.85&&Math.abs(u-.65)>.008&&Math.abs(v-.67)>.012;
 let fill=u>.08&&u<.22&&v>.45&&v<.72;let base=v>.5?96:53;
 let c=window?[221,216,202]:fill?[188,199,204]:[base+13,base+6,base];
 let i=(y*w+x)*4;p.set([...c,255],i)}
 const t=new THREE.DataTexture(p,w,h);t.mapping=THREE.EquirectangularReflectionMapping;t.encoding=THREE.sRGBEncoding;t.magFilter=t.minFilter=THREE.LinearFilter;t.needsUpdate=true;scene.environment=t
}
function plushNap(body,fur){
 let seed=1281;function random(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
 for(let part of body.children.slice()){
  if(part.material!==fur)continue;let pos=[],colors=[],count=Math.ceil(13500*part.scale.x*part.scale.y);
  for(let n=0;n<count;n++){let y=2*random()-1,theta=random()*2*Math.PI,r=Math.sqrt(1-y*y),x=r*Math.cos(theta),z=r*Math.sin(theta);
   let len=.0025+random()*.005,k=.58+random()*.25;pos.push(x,y,z,x+x*len/part.scale.x,y+(y-.32)*len/part.scale.y,z+z*len/part.scale.z);colors.push(k,.60*k,.34*k,k+.07,.68*k,.41*k)}
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));let pile=new THREE.LineSegments(geo,new THREE.LineBasicMaterial({vertexColors:true,transparent:true,opacity:.46}));pile.raycast=()=>{};part.add(pile)
 }
}
function patchPocket(color,kind){
 const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');
 g.fillStyle=color;g.fillRect(0,0,512,512);
 if(kind===0){for(let a=0;a<512;a+=54){g.fillStyle='rgba(120,83,114,.20)';g.fillRect(a,0,24,512);g.fillRect(0,a,512,24)}}
 if(kind===1){for(let i=-512;i<520;i+=35){g.strokeStyle='#a7b39b';g.lineWidth=4;g.beginPath();g.moveTo(i,0);g.lineTo(i+512,512);g.stroke()}}
 if(kind===2){for(let y=18;y<512;y+=42)for(let x=15;x<512;x+=46){g.fillStyle='#e8d8bd';g.beginPath();g.arc(x+(y%84===18?0:20),y,3,0,Math.PI*2);g.fill()}}
 function oval(x,y,rx,ry,angle,fill){g.save();g.translate(x,y);g.rotate(angle);g.fillStyle=fill;g.beginPath();g.ellipse(0,0,rx,ry,0,0,Math.PI*2);g.fill();g.restore()}
 if(kind!==1){const x=kind===0?258:297,y=270;g.save();g.translate(x,y);g.rotate(kind===0?-.22:.14);
 g.fillStyle=kind===0?'#e8c49f':'#dbacb3';g.beginPath();g.roundRect(-93,-95,186,190,26);g.fill();g.setLineDash([8,6]);g.lineWidth=2.8;g.strokeStyle='#886962';g.strokeRect(-80,-80,160,160);g.setLineDash([]);
 for(let j=0;j<6;j++){let a=j*Math.PI/3;oval(31*Math.cos(a),31*Math.sin(a),28,15,a,kind===0?'#fbebd2':'#efe2b1')}oval(0,0,18,18,0,'#ab8461');g.restore()}
 else{g.save();g.translate(245,295);g.rotate(-.06);g.fillStyle='#f0e3ca';g.fillRect(-135,-46,270,92);g.strokeStyle='#947c71';g.lineWidth=2;g.setLineDash([8,6]);g.strokeRect(-127,-37,254,74);g.fillStyle='#775c64';g.font='italic bold 44px Georgia';g.textAlign='center';g.fillText('Molly',0,16);g.restore()}
 for(let n=0;n<512;n+=3){g.fillStyle='rgba(255,246,226,.085)';g.fillRect(n,0,1,512);g.fillStyle='rgba(75,47,48,.065)';g.fillRect(0,n,512,1)}
 let tex=new THREE.CanvasTexture(c);tex.encoding=THREE.sRGBEncoding;tex.anisotropy=renderer.capabilities.getMaxAnisotropy();
 return mat(0xffffff,{map:tex,bumpMap:grain("cloth"),bumpScale:.0022,side:THREE.DoubleSide})
}
const names={works:'作品本',research:'论文本',memo:'备忘录',bear:'口袋小熊',pen:'书写笔',about:'个人名片',phone:'翻盖手机 · 简历'},view=document.querySelector('#view'),panel=document.querySelector('#panel'),content=document.querySelector('#content');let camera,renderer,scene,bag,front,back,opened=false,yaw=.25,focus=null,timer,models={},hotspots={},home={},target=new THREE.Vector3(0,1.9,0),motion=matchMedia('(prefers-reduced-motion: reduce)').matches;
const V=(x,y,z)=>new THREE.Vector3(x,y,z),mat=(color,extra={})=>new THREE.MeshStandardMaterial({color,roughness:.88,...extra});
function fabric(color,plush=false){let c=document.createElement('canvas');c.width=c.height=128;let ctx=c.getContext('2d');ctx.fillStyle=color;ctx.fillRect(0,0,128,128);for(let y=0;y<128;y+=2){ctx.fillStyle='rgba(0,0,0,.11)';ctx.fillRect(0,y,128,1)}for(let x=0;x<128;x+=3){ctx.fillStyle='rgba(255,255,255,.075)';ctx.fillRect(x,0,1,128)}if(plush)for(let i=0;i<4800;i++){ctx.fillStyle=i%2?'#bb8964':'#d7ac81';ctx.fillRect(Math.random()*128,Math.random()*128,2,2)}let t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(5,3);t.encoding=THREE.sRGBEncoding;return mat(0xffffff,{map:t,bumpMap:grain(plush?"paper":"cloth"),bumpScale:plush?.0009:.0021,side:THREE.DoubleSide})}
function mesh(g,m,p=bag){let o=new THREE.Mesh(g,m);p.add(o);o.castShadow=o.receiveShadow=true;return o}function ball(p,x,y,z,a,b,c,m){let o=mesh(new THREE.SphereGeometry(1,32,24),m,p);o.position.set(x,y,z);o.scale.set(a,b,c);return o}function tube(p,pts,r,m){return mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),Math.max(10,pts.length*2),r,8,false),m,p)}
function surface(p,fn,m,U=64,W=16){let xyz=[],uv=[],idx=[];for(let j=0;j<=W;j++)for(let i=0;i<=U;i++){xyz.push(...fn(i/U,j/W).toArray());uv.push(i/U,j/W);if(j&&i){let n=j*(U+1)+i;idx.push(n-U-2,n-1,n,n-U-2,n,n-U-1)}}let g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(xyz,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return mesh(g,m,p)}
function rounded(p,w,h,d,r,m){let s=new THREE.Shape();s.moveTo(-w/2+r,-h/2);s.lineTo(w/2-r,-h/2);s.quadraticCurveTo(w/2,-h/2,w/2,-h/2+r);s.lineTo(w/2,h/2-r);s.quadraticCurveTo(w/2,h/2,w/2-r,h/2);s.lineTo(-w/2+r,h/2);s.quadraticCurveTo(-w/2,h/2,-w/2,h/2-r);s.lineTo(-w/2,-h/2+r);s.quadraticCurveTo(-w/2,-h/2,-w/2+r,-h/2);return mesh(new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:.014,bevelThickness:.014,bevelSegments:3}),m,p)}
function print(p,txt,w,h,x,y,z,bg,fg){let c=document.createElement('canvas');c.width=768;c.height=256;let a=c.getContext('2d');a.fillStyle=bg;a.fillRect(0,0,768,256);a.fillStyle=fg;a.font='bold 130px Georgia';a.textAlign='center';a.textBaseline='middle';a.fillText(txt,384,137,705);let t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;let o=mesh(new THREE.PlaneGeometry(w,h),mat(0xffffff,{map:t}),p);o.position.set(x,y,z)}
function object(k,x,y,z){let p=new THREE.Group();bag.add(p);p.position.set(x,y,z);models[k]=p;home[k]=p.position.clone();p.userData.key=k;return p}
function init(){scene=new THREE.Scene();renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});renderer.setPixelRatio(Math.min(devicePixelRatio,matchMedia('(pointer:coarse)').matches?1.25:1.8));renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=.85;renderer.outputEncoding=THREE.sRGBEncoding;renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;view.append(renderer.domElement);renderer.domElement.tabIndex=0;bindBagOrbit(renderer.domElement);bindTurns(renderer.domElement);bindInk(renderer.domElement);camera=new THREE.PerspectiveCamera(33,1,.1,65);camera.position.set(2,3.8,9);scene.add(new THREE.HemisphereLight(0xf6efe6,0x9f888c,.54));let light=new THREE.DirectionalLight(0xffebd2,1.12);light.position.set(-4,6,3);light.castShadow=true;light.shadow.mapSize.setScalar(matchMedia('(pointer:coarse)').matches?1024:2048);Object.assign(light.shadow.camera,{left:-5,right:5,top:6,bottom:-5});light.shadow.normalBias=.018;scene.add(light);let floor=mesh(new THREE.PlaneGeometry(120,120),new THREE.ShadowMaterial({opacity:.20}),scene);floor.rotation.x=-Math.PI/2;floor.position.y=-.035;bag=new THREE.Group();scene.add(bag);
studioReflections();contactShadow();let cloth=fabric('#cc8d9e'),trim=fabric('#eee0c4'),seam=mat(0xd4cfbd),dark=mat(0x252b25),metal=mat(0xbab7ad,{metalness:.84,roughness:.27,bumpMap:grain("metal"),bumpScale:.00035}),pow=(n,e)=>Math.sign(n)*Math.pow(Math.abs(n),e);
let wall=(u,v)=>{let t=u*Math.PI*2,x=pow(Math.cos(t),.44),z=pow(Math.sin(t),.46);return V(x*(1.84+.12*v),.07+v*(2.02-.09*(1-x*x)),z*(.56+.16*v+(.027*Math.cos(11*x)+.015*Math.sin(17*x-4*v)+.014*Math.cos(8*x+6*v))*Math.sin(Math.PI*v)))};
let shellMesh=surface(bag,wall,cloth,120,22);shellMesh.name='bag-shell';shellMesh.userData.pinSurface=true;const liner=fabric('#957381');
 const inner=(u,v)=>{const p=wall(u,v);p.x*=.987;p.z*=.972;p.y+=.014-.033*v;return p};
 surface(bag,inner,liner,120,26);
 function bottom(parent,rim,material,n,depth){return surface(parent,(u,v)=>{const edge=rim(u),center=rim(0).clone().add(rim(.5)).multiplyScalar(.5);center.y-=depth;return center.lerp(edge,v)},material,n,12)}
 bottom(bag,u=>wall(u,0),cloth,120,.025).name='closed-main-base';
 bottom(bag,u=>inner(u,0),liner,120,-.045);
 surface(bag,(u,v)=>inner(u,1).lerp(wall(u,1),v),trim,120,3);let line=(fn,n=65)=>Array.from({length:n},(_,i)=>fn(i/(n-1)));tube(bag,line(u=>wall(u,1),100),.048,trim);
 const baseCloth=fabric('#b07887');
 function facing(u,v){const p=wall(u,.004+.164*v);p.x*=1.007;p.z*=1.017;return p}
 const facingMesh=surface(bag,facing,baseCloth,120,9);facingMesh.name='base-facing';facingMesh.userData.pinSurface=true;
 function stitches(parent,fn,count,material){
  const xyz=[];for(let i=0;i<count;i++)xyz.push(...fn(i/count).toArray(),...fn((i+.57)/count).toArray());
  const geom=new THREE.BufferGeometry();geom.setAttribute('position',new THREE.Float32BufferAttribute(xyz,3));parent.add(new THREE.LineSegments(geom,material))
 }
 const flax=new THREE.LineBasicMaterial({color:0xdfc9b5});
 for(const row of [.85,.95])stitches(bag,u=>{const p=facing(u,row);p.x*=1.001;p.z*=1.003;return p},290,flax);
 for(const side of [-1,1])for(const x of [-1.10,1.10]){
  const tape=(u,v)=>{let xx=x+.18*(u-.5),t=Math.acos(Math.sign(xx)*Math.pow(Math.abs(xx)/(1.84+.12*v),1/.44));let p=wall(side===1?t/(2*Math.PI):1-t/(2*Math.PI),v);p.z+=side*.024;return p};
  const web=surface(bag,tape,trim,8,50);web.name='webbing-'+side+'-'+x;web.userData.pinSurface=true;
  for(let u of [.1,.9])stitches(bag,v=>{let p=tape(u,v);p.z+=side*.003;return p},60,flax)
 }

// Each gusset starts on the front wall and expands toward the rolled lip.
const pocketDepth=(x)=>.73*Math.pow(Math.max(.001,1-Math.pow(Math.abs(x)/1.96,2/.44)),.46/2);
let pocketDefs=[[-1.85,-.70,1.20,.53,'#d8c9e8'],[-.70,.42,1.08,.38,'#c8dfbc'],[.42,1.83,1.36,.88,'#c1d4be']];
for(let [left,right,height,depth,color] of pocketDefs){
 let textile=patchPocket(color,left < -1 ? 0 : left < 0 ? 1 : 2);
 let fn=(u,v)=>{let x=left+(right-left)*u,s=Math.sin(Math.PI*u);
 if(left>0){
  const dx=(x-1.10)/.49,bulge=Math.exp(-dx*dx*1.4)*Math.pow(s,.30);
  const rim=1.38-.125*bulge;
  const fold=.014*Math.sin(26*u+3*v)*s*(1-bulge)*Math.sin(Math.PI*v);
  return V(x,.865+v*(rim-.865),pocketDepth(x)+.012+.51*bulge*(.83+.17*Math.sin(v*Math.PI*.5))+.032*s+fold)
 }
 return V(x,.14+v*(height-.14-.13*s),pocketDepth(x)-.05+.065*v+depth*Math.pow(s,.56)*(.22+.78*Math.sin(v*Math.PI*.52))+.024*Math.sin(28*u+4*v)*Math.sin(Math.PI*v)*(1-s*s))};
 const lining=fabric(left>0?'#88907c':'#9d8991');
 // A closed back, bottom and two gussets meet the outer panel on shared boundaries.
 const rear=(u,v)=>{const p=fn(u,v);let t=.5;let seamPoint;   for(let j=0;j<4;j++){const x=Math.min(.999999,Math.abs(p.x)/(1.84+.12*t));const theta=Math.acos(Math.sign(p.x)*x**(1/.44));const fraction=theta/(2*Math.PI);t=THREE.MathUtils.clamp((p.y-.07)/(wall(fraction,1).y-.07),0,1);seamPoint=wall(fraction,t)}   p.z=seamPoint.z+.002;return p};
 surface(bag,rear,lining,60,16);
 surface(bag,(u,v)=>{const p=rear(u,0).lerp(fn(u,0),v);p.y-=.025*Math.sin(v*Math.PI);return p},lining,60,12).name='closed-pocket-base';
 for(const side of [0,1])surface(bag,(u,v)=>rear(side,v).lerp(fn(side,v),u),textile,12,24);
 surface(bag,(u,v)=>{const p=fn(u,v);p.z-=.012;return p},lining,60,24);
 surface(bag,(u,v)=>{const p=fn(u,1);p.z-=.012*v;return p},trim,60,2);tube(bag,line(u=>fn(u,0)),.013,trim);
 let pocketMesh=surface(bag,fn,textile,60,24);pocketMesh.name='pocket-'+left;pocketMesh.userData.pinSurface=true;tube(bag,line(u=>fn(u,1)),.043,trim);
 for(let edge of [0,1])tube(bag,line(v=>fn(edge,v)),.019,trim);
 for(let i=0;i<27;i++){let a=fn(i/27,.94),b=fn((i+.48)/27,.94);a.z+=.012;b.z+=.012;tube(bag,[a,b],.006,seam)}
}
function handle(z,top){let g=new THREE.Group();bag.add(g);g.position.set(0,1.97,z);let fn=(u,v)=>{let t=Math.PI*u;return V((1.10+.12*(v-.5))*Math.cos(t), (top+.12*(v-.5))*Math.pow(Math.sin(t),.82),.07*Math.sin(t))};surface(g,fn,trim,80,5);surface(g,(u,v)=>fn(u,v).add(V(0,0,-.029)),trim,80,5);for(let edge of [0,1])surface(g,(u,v)=>fn(u,edge).add(V(0,0,-.029*v)),trim,80,2);for(let v of [.08,.92])tube(g,line(u=>fn(u,v)),.012,seam);return g}back=handle(-.76,1.81);front=handle(.78,1.72);
for(let x of [-1.1,1.1]){let strap=rounded(bag,.18,.67,.04,.035,trim);strap.position.set(x,1.76,.72);ball(bag,x,1.52,.78,.041,.041,.016,metal)}
function book(k,x,y,z,w,h,color,txt){let p=object(k,x,y,z);rounded(p,w,h,.12,.045,mat(0xe4d8b5,{bumpMap:grain("paper"),bumpScale:.0007}));rounded(p,w+.035,h+.035,.023,.05,mat(color)).position.z=-.025;
let lid=new THREE.Group();p.add(lid);lid.position.set(0,h/2,.14);p.userData.lid=lid;
rounded(lid,w+.035,h+.035,.023,.05,mat(color,{roughness:.59,bumpMap:grain("paper"),bumpScale:.001})).position.y=-h/2;
print(lid,txt,w*.78,.29,0,-h*.22,.043,color,'#432e45');
for(let i=0;i<14;i++){let o=mesh(new THREE.TorusGeometry(.077,.014,8,20),metal,p);o.rotation.y=Math.PI/2;o.position.set((i/13-.5)*(w-.16),h/2,.07)}for(let i=1;i<=4;i++){let edge=rounded(p,w-.01,h-.01,.002,.04,mat(i%2?0xfbf4e4:0xe2d8bf));edge.position.z=.022*i}
// Thin cut edges remain visible along the fore edge and either side.
 for(let j=0;j<11;j++){let z=.006+j*.010;const edge=mat(j%3===0?0xc9bea8:0xe5dcc8);
  for(let side of [-1,1]){let strip=mesh(new THREE.BoxGeometry(.002,h-.085,.0014),edge,p);strip.position.set(side*(w/2+.0145),0,z)}
  let bottom=mesh(new THREE.BoxGeometry(w-.07,.002,.0014),edge,p);bottom.position.set(0,-h/2-.0145,z)
 }
 for(let i=0;i<14;i++){let hole=ball(lid,(i/13-.5)*(w-.16),-.040,.039,.017,.023,.002,mat(0x705e53))}
 p.rotation.z=k==='works'?-.065:.085;paperSurface(k,w,h);p.userData.rest=p.rotation.z;return p}
book('research',.16,2.14,-.45,2.91,1.52,'#afcee9','Research Notes');book('works',-.13,1.99,-.12,2.87,1.56,'#f2b2c8','Selected Works');book('memo',-1.28,1.26,.85,.58,.72,'#f4dc93','Memo');
let teddy=object('bear',1.1,1.29,.991),fur=fabric('#cea37d',true),cream=mat(0xe9cfa7);ball(teddy,0,-.113,0,.26,.339,.218,fur);
 for(let side of [-1,1])ball(teddy,side*.101,-.324,-.023,.097,.092,.084,fur);ball(teddy,0,.22,0,.31,.28,.23,fur);for(let s of [-1,1]){ball(teddy,s*.235,.44,0,.115,.115,.075,fur);ball(teddy,s*.235,.44,.065,.06,.06,.025,cream);ball(teddy,s*.113,.255,.202,.031,.035,.024,dark).name="eye";ball(teddy,s*.25,-.03,.075,.09,.14,.1,fur).name=s>0?"paw":"leftPaw"}ball(teddy,0,.126,.206,.135,.093,.07,cream);for(let side of [-1,1])ball(teddy,side*.104,.267,.226,.009,.010,.005,mat(0xf9ebcf));ball(teddy,0,.16,.263,.055,.034,.022,dark);
for(let side of [-1,1])tube(teddy,[V(0,.134,.274),V(side*.014,.105,.27),V(side*.048,.103,.26)],.005,dark);
addStack(bag);let thread=mat(0x76553e);
 for(let j=0;j<15;j++){let a=.22+j*.145,b=a+.078;tube(teddy,[V(.018*Math.sin(a),.22+.28*Math.cos(a),.231*Math.sin(a)),V(.018*Math.sin(b),.22+.28*Math.cos(b),.231*Math.sin(b))],.0017,thread)}
 plushNap(teddy,fur);let pens=object('pen',-.10,1.17,.89);for(let i=0;i<3;i++){let g=new THREE.Group();pens.add(g);g.userData.number=i;let cone=mesh(new THREE.ConeGeometry(.042,.11,24),metal,g);cone.rotation.z=Math.PI;cone.position.y=-.715;ball(g,0,-.770,0,.007,.007,.007,dark);g.position.set((i-1)*.105,i*.065,0);g.rotation.z=-.035*i;let m=new THREE.MeshPhysicalMaterial({color:[0xa0b9bb,0xe59a9d,0xdbbe6a][i],roughness:.35,clearcoat:.33,clearcoatRoughness:.24});let shell=mesh(new THREE.CylinderGeometry(.047,.042,1.32,32),new THREE.MeshPhysicalMaterial({color:0xe9ebe6,transparent:true,opacity:.34,depthWrite:false,roughness:.22,clearcoat:.65}),g);
 mesh(new THREE.CylinderGeometry(.015,.012,1.28,12),mat([0x32423c,0x9e5363,0x485e83][i]),g);
 let grip=mesh(new THREE.CylinderGeometry(.049,.045,.39,32),m,g);grip.position.y=-.435;
 for(let j=0;j<7;j++){let ridge=mesh(new THREE.TorusGeometry(.046,.0017,5,24),m,g);ridge.rotation.x=Math.PI/2;ridge.position.y=-.58+j*.045}
 let cap=mesh(new THREE.CylinderGeometry(.047,.047,.19,28),m,g);cap.position.y=.55;
 let clicker=mesh(new THREE.CylinderGeometry(.033,.033,.090,20),m,g);clicker.position.y=.683;ball(g,0,.66,0,.047,.05,.047,m);tube(g,[V(.05,.59,.017),V(.065,.54,.026),V(.065,.33,.026)],.014,metal)}
for(const pen of pens.children){let band=mesh(new THREE.CylinderGeometry(.048,.048,.025,24),metal,pen);band.position.y=.31}
 // Fixed sewn sleeves: the book rests on the bottom fold, while its cover clears the lip.
 for(const [key,width,height] of [['works',2.87,1.56],['research',2.91,1.52],['memo',.58,.72]]){
  const book=models[key],holder=new THREE.Group();bag.add(holder);
  holder.position.copy(home[key]);holder.rotation.z=book.userData.rest;
  const half=width/2+.038,base=-height/2-.035;
  const cloth=key==='memo'?fabric('#bcaeb8'):fabric('#869785');
  function panelStrip(fn){return surface(holder,fn,cloth,28,4)}
  panelStrip((u,v)=>V((2*u-1)*half,base,-.057+.265*v));
  for(const sign of [-1,1])panelStrip((u,v)=>V(sign*half,base+v*height*.61,-.057+.265*u));
  panelStrip((u,v)=>V((2*u-1)*half,base+v*(height*.52+.028*Math.cos(2*Math.PI*u)),.208));
  // Back strip extends to the bag lining, with a folded hem at the visible edge.
  panelStrip((u,v)=>V((2*u-1)*half,base+v*height*.64,-.055));
  const y=base+height*.52;tube(holder,line(u=>V((2*u-1)*half,y+.028*Math.cos(2*Math.PI*u),.208)),.012,trim)
 }
 // The pen holder has a closed end at each nib and an elastic loop fixed to a fabric backing.
 const support=new THREE.Group();bag.add(support);support.position.copy(home.pen);
 for(let i=0;i<3;i++){let slot=new THREE.Group();support.add(slot);slot.position.set((i-1)*.105,i*.065,0);slot.rotation.z=-.035*i;
 let base=mesh(new THREE.CylinderGeometry(.049,.041,.020,20),trim,slot);base.position.y=-.787;
 surface(slot,(u,v)=>{let ang=2*Math.PI*u;return V(.052*Math.cos(ang),-.778+v*.269,.052*Math.sin(ang))},trim,24,4);
 tube(slot,line(u=>{let a=Math.PI*u;return V(.059*Math.cos(a),-.16,.057*Math.sin(a))}),.012,trim);
 }
 let spine=rounded(bag,.68,.66,.025,.018,fabric('#a5b59a'));spine.position.set(-.12,.69,.753);
 let fold=rounded(bag,.66,.032,.11,.01,trim);fold.position.set(-.12,.979,.756);
let tag=object('about',-.94,1.74,.84);tag.rotation.z=-.15;rounded(tag,.55,.38,.044,.045,mat(0xb29965,{metalness:.72,roughness:.42,bumpMap:grain('metal'),bumpScale:.00035}));
 let stamp=document.createElement('canvas');stamp.width=512;stamp.height=192;let sg=stamp.getContext('2d');sg.font='italic bold 125px Georgia';sg.fillStyle='#534331';sg.textAlign='center';sg.fillText('Molly',256,143);let st=new THREE.CanvasTexture(stamp);st.encoding=THREE.sRGBEncoding;let letters=mesh(new THREE.PlaneGeometry(.46,.17),mat(0xffffff,{map:st,transparent:true,alphaTest:.15}),tag);letters.position.z=.060;
 ball(tag,0,.15,.059,.024,.024,.002,dark);let eyelet=mesh(new THREE.TorusGeometry(.025,.006,8,24),metal,tag);eyelet.position.set(0,.15,.062);tube(tag,[V(0,.15,.064),V(-.105,.39,-.03),V(-.20,.33,-.076),V(-.17,.24,-.10)],.017,metal);
makePhone();bindViewfinder(renderer.domElement);phoneGestures(renderer.domElement);let ray=new THREE.Raycaster();renderer.domElement.onclick=e=>{if(focus==="pen")return;let r=renderer.domElement.getBoundingClientRect();ray.setFromCamera({x:2*(e.clientX-r.left)/r.width-1,y:1-2*(e.clientY-r.top)/r.height},camera);if(focus==='phone'){phoneHit(ray);return}if(traveller){pageHit(ray);return}let hit=ray.intersectObjects(bag.children,true).find(({object})=>{
  if(!object.isMesh||object.material?.visible===false)return false;
  for(let node=object;node;node=node.parent)if(!node.visible)return false;
  return true
 });if(hit){if(hit.object.userData.noteId){movePinned(hit.object.userData.noteId);return}let o=hit.object;while(o&&!o.userData.key){if(o.userData.number!==undefined)selectedPen=o.userData.number;o=o.parent}o?choose(o.userData.key):toggleBag()}};
new ResizeObserver(()=>{renderer.setSize(view.clientWidth,view.clientHeight,false);camera.aspect=view.clientWidth/view.clientHeight;camera.updateProjectionMatrix()}).observe(view);draw()}
const anchor={works:[-.82,2.57,.12],research:[1.12,2.94,-.36],memo:[-1.42,1.45,1.13],bear:[1.1,1.56,1.25],pen:[-.12,1.80,1.03],about:[-.97,1.61,.98]};

let lastFrame=0;
function draw(now=0){
 const dt=Math.min(.06,Math.max(.001,(now-lastFrame)/1000));lastFrame=now;
 const a=motion?1:1-Math.exp(-dt*8), active=focus&&models[focus];
 let look=active?home[focus].clone():V(-.10,opened?1.60:1.82,0);
 const lift={works:.70,research:.84,memo:.28,bear:0,pen:0,about:0};
 if(active)look.y+=(lift[focus]??0)*.75;
 if(focus!=="phone")target.lerp(look,a);const aspect=camera.aspect||1;
 let distance=active?Math.max(7.25,8.25/aspect)*(focus==='bear'?.91:.79):Math.max(7.7,8.7/aspect);
 const elevation=(!active&&pitch!==null)?pitch:Math.atan2(opened?2.55:1.35,distance);
 const radius=Math.hypot(distance,opened?2.55:1.35),horizontal=radius*Math.cos(elevation);
 if(focus!=="phone")camera.position.lerp(V(look.x+horizontal*Math.sin(yaw),look.y+radius*Math.sin(elevation),look.z+horizontal*Math.cos(yaw)),tracking?.drag?1:a);
 if(reading&&traveller){
 const o=models[traveller],d=o.userData;const distance=Math.max(d.h*1.22,(d.w+(traveller!=='memo'?.72:0))*1.10/aspect)/(2*Math.tan(camera.fov*Math.PI/360));
 const center=o.position.clone();center.z+=.137;target.copy(center);
 camera.position.copy(center);camera.position.z+=distance;
 }if(focus==='phone')phoneCamera(a);if(writing)writingCamera();camera.lookAt(target);camera.updateMatrixWorld();
 front.rotation.x+=((opened?.72:0)-front.rotation.x)*a;
 back.rotation.x+=((opened?-.72:0)-back.rotation.x)*a;
 for(const k in models){
   let obj=models[k];if(k!=="phone"&&traveller!==k)obj.position.y+=(home[k].y+(focus===k?lift[k]:0)-obj.position.y)*a;
   if(k==='bear'){let alive=focus==='bear'&&!motion;for(let limb of obj.children){if(limb.name==='eye')limb.scale.y=.035*(alive&&now%3200<135?.16:1);if(limb.name==='paw'){limb.position.y=alive?.15+.04*Math.sin(now*.009):-.03;limb.position.x=alive?.32:.25;limb.rotation.z=alive?-1+.30*Math.sin(now*.011):0}}obj.rotation.y=alive?.068*Math.sin(now*.003):0}if(k==='bear')obj.rotation.z+=( (focus==='bear'&&!motion?.023*Math.sin(now*.003):0)-obj.rotation.z)*a;
   
 }
 phoneTick(now);renderer.render(scene,camera);if(focus==="bear")placeBalloon();requestAnimationFrame(draw)
}
const paperTitle="从“举起手机”到“眨一下眼”：AI眼镜时代日常拍摄的社交边界消解与重构",chapters=[{"name": "从“举起手机”到“眨一下眼”：AI眼镜时代日常拍摄的社交边界消解与重构", "tab": "AI眼镜", "blocks": [{"kind": "p", "text": "罗语墨"}, {"kind": "p", "text": "（西北大学 新闻传播学院，西安 710127）"}, {"kind": "p", "text": "摘要：2024年以来，以Ray-Ban Meta为代表的AI智能眼镜在国内社交平台引发广泛讨论。与手机拍照不同，AI眼镜将“举起手机—对准—拍摄”这一公开动作压缩为眨眼或语音指令，外部观察者难以察觉。本文认为，手机时代“举起手机”这一动作本身构成了一道隐形的社交边界——它以仪式化的方式宣告“我在记录”，从而获得周围人的默认许可。AI眼镜的普及正在消解这道边界：拍摄行为的不可见化、第一视角的天然侵入性、设备持续在线的待命状态以及零摩擦的分享机制，使得被拍者的知情同意权、公共空间中的默认隐私预期、以及戴镜者与非戴镜者之间的记录权力关系都发生了结构性变化。本文以戈夫曼的拟剧理论、梅洛维茨的媒介情境论和尼森鲍姆的“语境完整性”理论为分析框架，结合国内外公开报道与社交平台讨论文本，探讨这一边界消解的机制、伦理后果，以及场所规则、平台规范与用户日常礼仪层面正在萌生的新边界形态。"}, {"kind": "p", "text": "关键词：AI眼镜；第一视角；日常拍摄；社交边界；隐私伦理；可穿戴媒介"}, {"kind": "h", "level": 1, "text": "引言"}, {"kind": "p", "text": "2024年起，Ray-Ban Meta智能眼镜在国内测评圈迅速走红，XREAL、VITURE等国产可穿戴设备也陆续跟进。与早年Google Glass充满技术演示感的形象不同，这一代AI眼镜在外观上已经接近普通墨镜，却把“拍摄—回看—分享”这条链路压缩到了近乎无感的程度：眨一下眼角就能拍照，说一句“拍一段”就能录像，素材自动同步到手机相册，再一键发布到小红书或抖音。"}, {"kind": "p", "text": "围绕这类设备，媒体和用户最先讨论的往往是画质、续航、值不值得买。但传播研究更关心的问题其实是另一个：当“拍”这个动作本身变得不可见、不可被周围人察觉时，我们的日常社交会发生什么变化？在手机时代，“举起手机”本身就是一个公开信号，它告诉同桌的人、告诉街上的路人、告诉约会对象：“我正在记录。”这个信号如此自然，以至于我们从未把它当作一道边界。AI眼镜恰恰把这道信号拿掉了。"}, {"kind": "p", "text": "本文不打算做问卷调查或用户访谈，而是基于已有的媒介理论、公开报道、政策文本以及社交平台上用户主动公开发布的内容，对这一现象做一次思辨性的梳理。核心问题是：手机时代由“举起手机”这一动作维系的社交边界，在AI眼镜时代是如何被消解的？消解之后，我们正在用哪些新的方式重新建立边界？"}, {"kind": "h", "level": 1, "text": "一、文献回顾与理论视角"}, {"kind": "h", "level": 2, "text": "（一）可穿戴媒介与“生活记录”研究"}, {"kind": "p", "text": "用可穿戴设备持续记录自己的生活，并不是全新事物。早在1998年，微软研究院就启动了MyLifeBits项目，试图把一个人一生的文档、照片、多媒体全部存储在一台可穿戴设备中；史蒂夫·曼（Steve Mann）则更早提出了“反监视”（sousveillance）概念，主张普通民众用随身摄像头记录权力机构与公共场所。这些早期实验关注的是“记忆”和“反抗”，设备本身笨重、不普及，拍摄行为也高度仪式化——要背上一台电脑、头戴一个显眼的摄像头。"}, {"kind": "p", "text": "今天的AI眼镜把这套“生活记录”（lifelogging）从亚文化行为推向了日常消费。设备外观普通、操作无感、并且天然连接社交平台。这意味着研究重点已经从“技术能不能记录”转向“记录这件事在社交中意味着什么”。国内关于智能传播、可穿戴媒介的讨论近年来大量涌现，但多集中在算法推荐、智能音箱、虚拟数字人等方向，对AI眼镜这种“第一视角持续记录”设备的专门讨论还比较少。"}, {"kind": "h", "level": 2, "text": "（二）社交中的拍摄仪式与隐私边界"}, {"kind": "p", "text": "关于拍照在社交中的位置，日常生活社会学早就有观察。我们都熟悉这样的场景：一桌人聚餐，有人举起手机对着菜，整桌人会自然地停一下、等他拍完再动筷；朋友帮你拍照时会问“这样可以吗”；被镜头对准的人会下意识整理表情。这些小细节说明，“拍照”在日常互动中从来不是一个纯粹的技术动作，而是一套有仪式感的社交流程。"}, {"kind": "p", "text": "隐私研究领域也有类似判断。尼森鲍姆（Helen Nissenbaum）提出的“语境完整性”（contextual integrity）理论认为，隐私的关键不在于信息是否被公开，而在于信息是否在合适的社会语境中按照合适的流动规则被传递。一段饭桌上的私人对话留在饭桌上，是正常的；但如果它被录下来、剪辑后发到几万人观看的短视频里，语境就被打破了，人就会感到被侵犯。这套理论比“公开还是私密”的二分法更适合分析AI眼镜带来的问题。"}, {"kind": "h", "level": 2, "text": "（三）理论视角"}, {"kind": "p", "text": "本文主要调用三组理论资源。其一是戈夫曼（Erving Goffman）的拟剧理论：人们在日常互动中区分“前台”与“后台”，前台是我们愿意被看到的表演区域，后台是放松、卸装、没有观众的区域。其二是梅洛维茨（Joshua Meyrowitz）的媒介情境论：电子媒介会不断模糊前台与后台、公共与私人的边界，制造新的“中间地带”。其三是福柯式的权力分析视角：谁掌握记录的能力，谁就在关系中拥有不对称的位置。这三组视角合在一起，足以把AI眼镜现象讲清楚。"}, {"kind": "h", "level": 1, "text": "二、手机时代：“举起手机”作为一道社交边界"}, {"kind": "h", "level": 2, "text": "（一）拍摄动作的公开性：一种视觉声明"}, {"kind": "p", "text": "要理解AI眼镜带来的变化，先得看清楚被它改变的那个“旧世界”是什么样。手机拍照的第一个特征，是拍摄动作本身是可见的。你需要从口袋或包里掏出手机、解锁、举起、对准、按快门。这一连串动作在视觉上是完全暴露的。同桌的人会看到你举着手机的角度，街上的人会意识到镜头对着自己，约会对象知道此刻自己正在被取景框筛选。"}, {"kind": "p", "text": "这个“可见性”不是多余的副产品，它本身就是一种社交语言。它在说：“我在拍了。”周围的人接收到这个信号之后，可以有各种反应——整理头发、比个手势、笑着说“别拍我”、或者干脆把脸转开。也就是说，“举起手机”这个动作承担了“预先告知”和“请求许可”的功能，尽管这套流程很少被明说。它不需要口头征求同意，因为动作本身已经完成了沟通。"}, {"kind": "h", "level": 2, "text": "（二）“前台化”效应：被记录时的行为调整"}, {"kind": "p", "text": "正因为举起手机是一个公开信号，日常情境会在这一瞬间发生“前台化”切换。梅洛维茨所说的前后台模糊，在手机时代其实是被这个动作精确地“框定”出来的：手机没举起的时候，我们处在后台；手机一举起来，周围所有人自动进入被观看状态。"}, {"kind": "p", "text": "这种前台化在许多日常场景里都能观察到。聚餐时举起手机拍菜，整桌人会等这一下；朋友聚会有人举起手机，原本摊在椅背上的人会悄悄坐直；家长在学校门口举起手机拍自己的孩子，旁边的家长会本能地把自己的孩子往身后拉一点。这些微小的身体反应，都是对“拍摄信号”的回应。也就是说，手机不只是记录工具，它还是一个情境切换器。"}, {"kind": "h", "level": 2, "text": "（三）偷拍为何被谴责：仪式即边界"}, {"kind": "p", "text": "一个反向的证据是：为什么“偷拍”会引起那么强烈的反感？手机偷拍、跟拍、厕所偷装摄像头，这些行为之所以在道德上被严厉谴责，并不是因为它们拍摄的内容本身有多私密，而是因为它们跳过了“举起手机”这道预先告知的仪式。被拍的人在毫不知情的情况下被拽进了前台，没有机会整理表情、没有机会说“不要”、也没有机会转身离开。"}, {"kind": "p", "text": "这道反向证据非常重要：它说明在手机时代，我们对“被拍”的容忍度，是建立在“拍摄动作可见”这个前提上的。一旦动作不可见，哪怕拍摄设备本身没什么变化，被拍者也会立刻感到被侵犯。AI眼镜的问题，恰恰在于它把所有拍摄动作都变成了“偷拍式”的——不是故意要偷拍，而是从外部看上去和偷拍没有区别。"}, {"kind": "h", "level": 1, "text": "三、AI眼镜：拍摄行为的“去仪式化”与边界消解"}, {"kind": "h", "level": 2, "text": "（一）动作的消失：从“举起”到“眨眼”"}, {"kind": "p", "text": "AI眼镜对社交边界最直接的冲击，是拍摄动作的不可见化。Ray-Ban Meta的拍照方式是轻触镜腿或者眨一下眼，录像则可以用语音指令启动。对外部观察者来说，这些动作和一个人正常地眨眼、摸一下脸、对眼镜说句话几乎没有区别。也就是说，手机时代那个承担“预先告知”功能的公开信号，被彻底拿掉了。"}, {"kind": "p", "text": "这个变化看似微小，实际上是结构性的。当拍摄动作从“公开表演”变成“内部触发”，周围人就失去了那个自动的反应起点。没有人会在别人眨眼的时候整理头发，也没有人会因为你摸了一下镜腿就把脸转开。拍摄不再是一个可以被周围人识别的社交事件，而变成了戴镜者一个人的内部动作。"}, {"kind": "h", "level": 2, "text": "（二）视角的变化：我的视线即镜头"}, {"kind": "p", "text": "第二个变化是视角。手机拍出来的画面，是“我伸着胳膊从某个角度拍出去的画面”，镜头和我的视线并不重合；更重要的是，举着手机这个动作本身就把“我在拍”这件事外化了。AI眼镜的镜头则嵌在镜框上，它的视角几乎等于我的第一人称视线——我在看谁，镜头就在拍谁；我在看什么，镜头就在记录什么。"}, {"kind": "p", "text": "这意味着“被拍”和“被注视”在视觉上被合并了。手机时代，被注视不一定被拍；但在AI眼镜这里，任何一次注视都潜在地是一次拍摄。一个戴AI眼镜的人盯着你的脸看，你无法判断这只是普通的对视，还是他正在记录你。这种不确定性本身就构成了压力。梅洛维茨所说的“前后台模糊”，在第一视角这里被推到了极致：我的目光所及，皆是可被记录的前台。"}, {"kind": "h", "level": 2, "text": "（三）持续在线：从“关键时刻”到“随时待命”"}, {"kind": "p", "text": "第三个变化是持续性。手机虽然随身带着，但它并不是随时准备拍的——你需要解锁、打开相机、对准。这中间有一段“犹豫时间”，很多瞬间在这段犹豫里就过去了。AI眼镜则是戴在脸上的：它一直在线，你随时可以触发，甚至可以回看刚才几秒钟的画面补录。"}, {"kind": "p", "text": "这种持续性改变了“什么值得被记录”的默认选项。手机时代我们记录的是“我决定要拍”的时刻：一道菜、一个景点、一次合影。AI眼镜让大量后台时刻进入了可记录范围——你发呆的表情、和朋友吐槽时皱起的眉头、刚起床没梳头的样子、走在路上偶然看到的一个路人。这些时刻本来是属于“后台”的，现在它们都有可能被第一视角捕捉下来。"}, {"kind": "h", "level": 2, "text": "（四）零摩擦分享：发布门槛的坍塌"}, {"kind": "p", "text": "最后一个变化是分享链路的零摩擦。手机时代，从拍一张照片到把它发到社交平台，中间要经过选图、修图、配文、发布这一整套流程，每一步都是一次“自我审查”——这张照片合适吗？会不会得罪谁？要不要裁掉旁边那个人？这套摩擦虽然麻烦，但它起到了缓冲作用，让很多“不该发”的内容在这一步被筛掉了。"}, {"kind": "p", "text": "AI眼镜把这套流程压缩到了极致：素材自动进相册，官方App一键同步，甚至可以直接直播第一视角。摩擦越小，被发出去的非自愿素材就越多。一个戴AI眼镜和朋友吃饭的人，完全可能在饭局结束后，把一段几分钟的第一视角视频直接发到小红书上——而视频里同桌所有人说过什么、做过什么，他们自己可能根本不知道已经被记录、被分享了。"}, {"kind": "p", "text": "把这四点放在一起看，AI眼镜就不是“一台更好的相机”，而是一种“没有仪式的拍摄”。而我们过去所有关于“被拍”的社交默契，都是建立在“拍摄有仪式”这个前提上的。前提没了，边界自然就松了。"}, {"kind": "h", "level": 1, "text": "四、边界消解之后的伦理与社交后果"}, {"kind": "h", "level": 2, "text": "（一）知情同意的失效"}, {"kind": "p", "text": "边界消解最直接的后果，是知情同意机制的失效。在手机时代，“我没说别拍”某种程度上被默认理解为“同意”，因为你已经看到了举起的手机。但在AI眼镜这里，你根本不知道自己被拍了，沉默不再等于同意。"}, {"kind": "p", "text": "尼森鲍姆的“语境完整性”在这种情况下被反复打破。一段只适合出现在朋友饭局里的对话、一个只适合在情侣之间出现的表情、一次你以为只有在场几个人知道的小插曲，都可能在你不知情的情况下被第一视角记录，然后通过零摩擦的分享机制进入公共平台。信息从“熟人语境”被瞬间抛入“陌生人语境”，这正是语境完整性被破坏的典型方式。"}, {"kind": "h", "level": 2, "text": "（二）公共空间“默认隐私”的坍塌"}, {"kind": "p", "text": "第二个后果，是公共空间中“默认不被镜头对准”这种预期的坍塌。我们都有这样的经验：在餐厅吃饭、在健身房锻炼、在地铁上发呆，虽然身处公共空间，但我们默认自己不会成为某个陌生人镜头里的主角。这种默认预期是日常放松感的来源之一。"}, {"kind": "p", "text": "AI眼镜让这种预期变得不可靠。2024年以来，国外陆续出现餐厅、健身房、演唱会明确禁止顾客佩戴智能眼镜的新闻，国内社交平台上也有不少讨论——“戴AI眼镜去咖啡店尴尬吗”“朋友戴它约会是什么体验”。这些争议的本质，不是设备本身有多可怕，而是大家突然意识到：原来在公共空间里，“被记录”这件事已经不需要经过我的同意了。"}, {"kind": "h", "level": 2, "text": "（三）记录权的不对等分布"}, {"kind": "p", "text": "第三个后果是记录权的不对称。戴AI眼镜的人拥有了随时记录的能力，不戴的人只能被动地成为被记录对象。这不是“大家都可以互相拍”的对等关系，而是一种单向的全景敞视——只不过塔楼上坐的不再是狱警，而是一个普通游客。"}, {"kind": "p", "text": "这种不对称在亲密关系中尤其明显。戴眼镜的一方说“我想记录我们的日常”，听起来是浪漫的；但不戴的那一方会问：我所有的疲惫、生气、没化妆的样子，都被存下来了吗？它们会被谁看到？当一方有记录权、另一方没有时，关系里就多了一层之前不存在的权力差。"}, {"kind": "h", "level": 2, "text": "（四）亲密关系中的新紧张"}, {"kind": "p", "text": "在小红书和抖音上，已经能看到一类新帖：吐槽对象或朋友戴AI眼镜的不适感。发帖人描述的通常不是“他拍了我什么见不得人的东西”，而是一种更模糊的感受——“只要他戴着那个东西，我就觉得自己在被持续看着，说话不敢随便，表情不敢放松。”这种感受非常典型地说明了问题：AI眼镜带来的紧张，不一定来自已经被拍下来的具体内容，而来自“不知道什么时候被拍”这种持续的不确定性本身。"}, {"kind": "h", "level": 1, "text": "五、新边界的尝试性建构"}, {"kind": "p", "text": "旧的边界被拆掉之后，社会并不是一片混乱。我们正在用各种方式重新建立边界，虽然这些方式还远没有手机时代“举起手机”那种默契。"}, {"kind": "h", "level": 2, "text": "（一）场所规则：禁令作为最直接的边界"}, {"kind": "p", "text": "最直接的反应来自场所经营者。国外已经有部分餐厅、健身房、演唱会场地贴出“禁止佩戴智能眼镜”的告示；国内虽然还没有形成普遍规则，但在特定私密或半私密空间（如更衣室、试衣间、高端餐厅），店家主动提醒顾客摘下眼镜的情况开始出现。这些禁令相当于用明文规则代替了原来那个隐含的社交信号，在某些高敏感空间重新划定了“不许拍”的边界。"}, {"kind": "h", "level": 2, "text": "（二）平台标识与内容治理"}, {"kind": "p", "text": "第二个层面是平台和政策。我国《生成式人工智能服务管理暂行办法》《人工智能生成合成内容标识办法》等文件，已经对AI生成内容的标识义务作出了规定。虽然这些规定主要针对AI生成内容，而不是AI眼镜实拍的第一视角视频，但它们反映了一个方向：未来平台可能会要求“由可穿戴设备拍摄并公开发布的内容”作出特殊标识，让观众在观看时知道自己面对的是第一视角实时记录。"}, {"kind": "h", "level": 2, "text": "（三）用户礼仪：从“举起手机”到“提前说一声”"}, {"kind": "p", "text": "最有意思的变化发生在日常礼仪层面。在社交平台上，越来越多AI眼镜用户在分享自己的使用心得时会提到一个新习惯：进餐厅之前、和朋友见面时，先主动说一句“我今天戴了这个眼镜，眨眼会拍照，介意的话我就摘了”。这句话正在替代手机时代那个“举起手机”的动作——它用语言把原来由动作承担的“预先告知”功能重新说了一遍。"}, {"kind": "p", "text": "这是一种非常朴素但重要的边界重建：当拍摄动作本身不可见时，人们只能用语言把它重新变可见。但和“举起手机”这种身体动作相比，口头告知更依赖个人自觉，也更容易被忘记。它能不能真正成为新的社交默契，还有待观察。"}, {"kind": "h", "level": 1, "text": "结论"}, {"kind": "p", "text": "AI眼镜带来的真正变化，不是画质的提升，而是拍摄这件事在社交中“可见性”的革命。在手机时代，“举起手机”这一看似平常的动作，实际上承担了预先告知、请求许可、切换情境等多重社交功能，它是一道我们习以为常却真实存在的边界。AI眼镜通过让拍摄动作消失、让镜头与视线重合、让设备持续在线、让分享零摩擦，系统性地拆掉了这道边界。"}, {"kind": "p", "text": "边界拆除之后，知情同意、公共空间预期、记录权力关系和亲密关系中的放松感都受到了冲击。与此同时，场所禁令、平台标识规则和“提前说一声”的新礼仪，正在尝试把边界一点点重新建起来。但这些新规则目前还处于雏形阶段，远没有当年“举起手机就等于告知”那样自然和稳固。"}, {"kind": "p", "text": "对传播研究来说，AI眼镜提出的问题是长期的：当第一视角持续记录成为可能，我们需要重新讨论“什么是公共的”“什么是私人的”“谁有权记录谁”这些基本命题。这不是一个可以靠某一条法规一劳永逸解决的问题，它会在未来几年的日常互动中被不断重新协商。本文所做的，只是在这轮协商刚刚开始时，把问题本身先讲清楚。"}, {"kind": "h", "level": 1, "text": "参考文献"}, {"kind": "p", "text": "[1] 欧文·戈夫曼. 日常生活的自我呈现[M]. 冯钢, 译. 北京: 北京大学出版社, 2008."}, {"kind": "p", "text": "[2] 约书亚·梅罗维茨. 消失的地域: 电子媒介对社会行为的影响[M]. 肖志军, 译. 北京: 清华大学出版社, 2002."}, {"kind": "p", "text": "[3] 米歇尔·福柯. 规训与惩罚: 监狱的诞生[M]. 刘北成, 杨远婴, 译. 北京: 生活·读书·新知三联书店, 1999."}, {"kind": "p", "text": "[4] 马歇尔·麦克卢汉. 理解媒介: 论人的延伸[M]. 何道宽, 译. 南京: 译林出版社, 2011."}, {"kind": "p", "text": "[5] 彭兰. 网络传播概论[M]. 4版. 北京: 中国人民大学出版社, 2020."}, {"kind": "p", "text": "[6] Nissenbaum H. Privacy in Context: Technology, Policy, and the Integrity of Social Life[M]. Stanford: Stanford University Press, 2010."}, {"kind": "p", "text": "[7] 国家互联网信息办公室. 生成式人工智能服务管理暂行办法[Z]. 2023-07-13."}, {"kind": "p", "text": "[8] 国家互联网信息办公室, 工业和信息化部, 公安部, 国家广播电视总局. 人工智能生成合成内容标识办法[Z]. 2025-03-14."}]}, {"name": "榫卯里的中国智慧", "tab": "榫卯观后感", "blocks": [{"kind": "p", "text": "——观传统木作工艺专题片有感"}, {"kind": "p", "text": "课程名称：马克思主义基本原理　　姓名：罗语墨"}, {"kind": "p", "text": "本学期马克思主义基本原理课程安排了围绕中华优秀传统文化开展的实践教学活动。我选择观看传统木作工艺专题片，把目光投向中国古建筑与传统家具中最不起眼却最核心的部分——榫卯。以往在博物馆里看到明清家具，只觉得木头温润、造型典雅；看完片子才明白，一件几百年不散架的桌椅、一座不用一钉一铆的古建筑，靠的正是榫卯之间严丝合缝的咬合。一部片子看下来，留在印象里的不只是精巧的手艺，更是藏在木头接缝处的中国人看待世界、处理关系的方式，也让我对教材里讲的唯物辩证法和实践观有了更具体、更真切的体会。"}, {"kind": "p", "text": "一、一榫一卯之间：专题片里的木作智慧"}, {"kind": "p", "text": "榫卯是中国传统木作中构件之间的连接方式：凸出的部分叫榫，凹进的部分叫卯，榫头嵌入卯眼，不靠钉子、不用胶水，仅凭木材本身的形状和摩擦把构件牢牢结合在一起。专题片从选材讲起，工匠顺着木材的纹理下料，再用凿子、锯子开出燕尾榫、粽角榫、格角榫、霸王枨等不同结构。燕尾榫因榫头形如燕尾而得名，越受力越咬紧；粽角榫用于三根木料在角部交汇，外形工整而内部咬合力强；霸王枨则从斜下方撑住桌腿，既加固结构又不遮挡腿部空间。"}, {"kind": "p", "text": "片子里最打动我的，是工匠反复试装、拆了再修的过程：榫头和卯眼之间差一丝一毫，要么装不进去，要么装上就松，只有反复比对、慢慢修合，才能做到严丝合缝、浑然一体。这种“差之毫厘”的讲究，正是传统手艺代代相传的功夫。一件件器物背后，是工匠对材料纹理、受力方式和尺寸分寸的长期揣摩，也是中国木作技艺绵延数千年的底气所在。"}, {"kind": "p", "text": "二、从榫卯结构看马克思主义基本原理"}, {"kind": "p", "text": "（一）对立统一：榫与卯相反相成"}, {"kind": "p", "text": "教材指出，对立统一规律是唯物辩证法的实质和核心，矛盾双方相互依存、相互贯通，并在一定条件下相互转化。榫凸、卯凹，一实一空，看似是两种相反的构件，实则谁也离不开谁：没有榫的凸出，卯便无处可嵌；没有卯的凹入，榫便无处着力。二者相互对立又相互配合，缺了任何一方，连接都无法成立。一件家具之所以稳固，恰恰在于这种对立双方的彼此成就。这让我体会到，矛盾并不是单纯的对立和冲突，相反相成、互为条件，正是事物得以存在和发展的基本方式。"}, {"kind": "p", "text": "（二）普遍联系：构件咬合为有机整体"}, {"kind": "p", "text": "唯物辩证法认为，联系具有普遍性，事物内部各要素之间相互制约、相互作用；整体居于主导地位，具有部分单独存在时所没有的功能。单看一根木料、一个榫头，都只是零散的材料；一旦通过榫卯彼此咬合，横、竖、斜向的构件便连成一个受力整体，重量顺着接缝层层传递，结构越压越稳。传统家具和古建筑能够历经数百年风雨而不塌，靠的不是某一根木料有多结实，而是构件之间形成的联系网络。反过来，局部一旦松动，也会牵动相邻构件。榫卯让我直观地看到：事物不是孤立存在的，把部分合理地组织成整体，才能产生超出部分之和的力量。"}, {"kind": "p", "text": "（三）实践出真知：来自劳动人民的经验总结"}, {"kind": "p", "text": "实践是认识的来源，也是认识发展的动力；人民群众是历史的创造者，是一切物质财富和精神财富的创造者。榫卯结构并非某个人凭空设计出来的，而是历代工匠在长期营造房屋、制作家具的实践中，不断试错、反复改进积累下来的认识成果。哪一种榫适合承重，哪一种卯利于藏缝，木材干湿收缩后如何仍能咬合，这些经验都来自真实的生产劳动，又反过来指导后世的木作实践。片子里那些手上布满老茧的工匠，正是教材所说的实践主体。榫卯里的智慧，归根到底是劳动人民在实践中形成、又在实践中检验和发展的智慧。"}, {"kind": "p", "text": "（四）辩证否定：传承改良中的“扬弃”"}, {"kind": "p", "text": "辩证否定观认为，否定是事物自身的否定，是联系的环节和发展的环节，其实质是“扬弃”——既克服又保留。榫卯技艺流传数千年，并非一成不变：后人在继承基本榫型的基础上，根据不同器物的用途不断改良结构，淘汰不合理的做法，保留经受住时间检验的部分。今天的设计师也把榫卯逻辑引入现代家具、文创产品甚至建筑设计之中。这种对待传统的态度，正是“扬弃”：不是全盘照搬，也不是彻底抛弃，而是在继承中创新，在创新中延续。"}, {"kind": "p", "text": "三、榫卯智慧的当代价值与青年启示"}, {"kind": "p", "text": "看完片子，我最先想到的是文化自信。榫卯这样一套不用一钉一胶的连接体系，曾支撑起中国无数古建筑和家具，背后是中国人对材料、结构和关系的深刻理解，是中华优秀传统文化中极具代表性的智慧成果。认识到这一点，我们对本土文化不再只是笼统地自豪，而是能说出它究竟高明在哪里。"}, {"kind": "p", "text": "同时，榫卯也提醒我们以辩证的态度对待传统文化。传统文化要在今天活下来，离不开创造性转化和创新性发展：把榫卯的结构智慧融入现代设计，让老手艺对接当代生活，而不是把它封存在博物馆里。这与教材讲的社会意识反作用于社会存在、文化在传承中发展，是一致的。"}, {"kind": "p", "text": "落到自己身上，榫卯“严丝合缝、反复修合”的功夫也让我反思学习态度。无论是做学问还是练一门技能，都没有一蹴而就的捷径，需要像工匠开榫一样，一点点打磨、一次次试错，把基础打扎实。榫与卯相互配合才能受力，人与人之间也是如此：懂得彼此依存、各安其位，才能共同撑起一件事。"}, {"kind": "p", "text": "结语"}, {"kind": "p", "text": "一榫一卯，藏着中国人的哲学，也印证着马克思主义基本原理并不抽象。从对立统一到普遍联系，从实践出真知到辩证扬弃，榫卯把教材上的原理变成了可以看见、可以触摸的结构。作为新时代的青年，我们既要读懂老祖宗留下的这份智慧，也要学会用科学的方法看待传统、传承文化，在继承中创新，把优秀传统文化真正转化为面向未来的力量。"}]}, {"name": "“热量镜”智能热量识别与饮食管理产品策划案", "tab": "热量镜", "blocks": [{"kind": "p", "text": "——用人工智能让每一餐的热量看得见"}, {"kind": "p", "text": "项目类型：产品策划案（课程作业）"}, {"kind": "p", "text": "姓    名：罗语墨"}, {"kind": "p", "text": "专业班级：网新智能传播"}, {"kind": "p", "text": "日    期：2026年10月20日"}, {"kind": "p", "text": "目录"}, {"kind": "p", "text": "摘要1"}, {"kind": "p", "text": "项目背景与策划思路1"}, {"kind": "p", "text": "外卖热量盲区：减脂人群“看不见”的热量1"}, {"kind": "p", "text": "现有解决方案的缺口3"}, {"kind": "p", "text": "策划思路与产品定位3"}, {"kind": "p", "text": "目标用户与需求分析4"}, {"kind": "p", "text": "目标用户画像4"}, {"kind": "p", "text": "核心需求与使用场景4"}, {"kind": "p", "text": "产品方案设计5"}, {"kind": "p", "text": "产品定位与价值主张5"}, {"kind": "p", "text": "产品整体架构5"}, {"kind": "p", "text": "核心功能模块6"}, {"kind": "p", "text": "人工智能技术应用方案6"}, {"kind": "p", "text": "食物图像识别：从“看见”到“认出”6"}, {"kind": "p", "text": "营养数据库检索与热量估算：从“认出”到“算准”6"}, {"kind": "p", "text": "大模型生成减脂建议：从“算热量”到“教你怎么吃”7"}, {"kind": "p", "text": "热量规划引擎：从“单餐”到“全天”7"}, {"kind": "p", "text": "外卖记忆与个性化校准：从“通用估算”到“越用越准”7"}, {"kind": "p", "text": "首页推荐与商家匹配：从“管理热量”到“选择食物”8"}, {"kind": "p", "text": "持续迭代：反馈驱动的AI闭环8"}, {"kind": "p", "text": "商业模式设计9"}, {"kind": "p", "text": "收入模式9"}, {"kind": "p", "text": "合作生态9"}, {"kind": "p", "text": "可行性分析10"}, {"kind": "p", "text": "技术可行性10"}, {"kind": "p", "text": "市场可行性10"}, {"kind": "p", "text": "合规与伦理边界10"}, {"kind": "p", "text": "推广与运营策略11"}, {"kind": "p", "text": "新媒体传播策略11"}, {"kind": "p", "text": "用户增长与留存11"}, {"kind": "p", "text": "风险分析与应对11"}, {"kind": "p", "text": "实施规划11"}, {"kind": "p", "text": "阶段规划11"}, {"kind": "p", "text": "团队与资源12"}, {"kind": "p", "text": "结论12"}, {"kind": "p", "text": "摘要"}, {"kind": "p", "text": "我国成年居民超重肥胖率已超过50%，18岁及以上居民超重率为34.3%、肥胖率为16.4%，减脂控重已成为覆盖面最广的健康需求之一；与此同时，我国网上外卖用户规模已达6.30亿人，市场规模约1.2万亿元，外卖餐食以高油高盐高热量著称，单份外卖含油量平均达45克、超出日推荐量50%。对减脂控重人群而言，最大的困境不是“不想吃”，而是“看不见”——面对一份外卖或一道菜，几乎无法判断它究竟包含多少热量。"}, {"kind": "p", "text": "现有工具难以弥补这一缺口：查营养表脱离具体餐食且费时费力；手动记录类应用录入繁琐、难以坚持；商家标注热量覆盖率低、口径不一、可信度存疑。市场缺少一种“看见即知、一划即得”的即时热量感知工具。"}, {"kind": "p", "text": "本策划案据此提出“热量镜”智能热量识别与饮食管理产品：以浏览器插件为核心载体，用户看见食物后通过预设手势或快捷键唤起划选识别，弹窗即时展示总热量、每100克热量、食材与酱汁热量明细以及“怎么吃能减少热量”的AI减脂建议；配套移动应用实现一日热量规划与剩余配额管理；配套智能电子秤以拍照识图、外卖重量记忆、盘子重量记忆解决称重繁琐问题；应用首页依据当日剩余热量推荐外卖，形成“识别—建议—记录—规划—推荐”的AI闭环。"}, {"kind": "p", "text": "商业模式上，产品通过智能电子秤硬件销售、商家广告费与联名次卡实现多元变现。从技术、市场与合规看，方案均具备可行性，并严守“健康提示而非医疗建议”的边界。建议以浏览器插件MVP切入，用真实效果数据驱动迭代，逐步实现“让每一餐的热量看得见、管得住”。"}, {"kind": "p", "text": "项目背景与策划思路"}, {"kind": "p", "text": "外卖热量盲区：减脂人群“看不见”的热量"}, {"kind": "p", "text": "超重肥胖已成为我国覆盖面最广的健康问题之一。国家卫生健康委发布的《中国居民营养与慢性病状况报告（2020年）》显示，我国成年居民超重肥胖率已超过50%，18岁及以上居民超重率为34.3%、肥胖率为16.4%，意味着每两名成年人中就有一人体重超标。在此背景下，减脂控重已从少数健身爱好者的需求演变为全民性的健康议题（见图1）。"}, {"kind": "image", "src": "assets/332ec176ed981129.webp"}, {"kind": "p", "text": "图1　中国居民超重与肥胖率"}, {"kind": "p", "text": "数据来源：国家卫生健康委《中国居民营养与慢性病状况报告（2020年）》。"}, {"kind": "p", "text": "外卖是减脂控重人群热量摄入的主要场景之一。中国互联网络信息中心数据显示，我国网上外卖用户规模达5.45亿人、市场规模约1.2万亿元，截至2025年12月，我国网上外卖用户规模已达6.30亿人，占网民整体的56%，用户规模保持持续增长（见图2）。与此同时，外卖餐食普遍高油高盐：观察研究显示，高销量外卖单份含油量平均达45克，超出日推荐量50%，一份盖浇饭的钠含量就可能接近甚至超过每日推荐上限。"}, {"kind": "image", "src": "assets/e5eaf6eb273f17f1.webp"}, {"kind": "p", "text": "图2　中国网上外卖用户规模持续增长"}, {"kind": "p", "text": "数据来源：中国互联网络信息中心（CNNIC）各期《中国互联网络发展状况统计报告》。"}, {"kind": "p", "text": "对减脂控重人群而言，外卖场景的核心困境是热量“不可见”。一份黄焖鸡米饭、一碗螺蛳粉、一杯奶茶，具体包含多少热量、多少蛋白质、多少油脂，用户只能靠直觉与经验猜测。热量信息的不透明直接导致两个后果：一是减脂计划难以执行，摄入量无法量化；二是“隐性热量”不断累积，外卖中的酱汁、油脂与含糖饮料往往贡献了超预期的热量。"}, {"kind": "p", "text": "现有解决方案的缺口"}, {"kind": "p", "text": "现有工具均无法解决“即时看见热量”的问题。第一类方案是营养知识查询，用户对照食物成分表或搜索平台逐项查热量，操作费时、脱离具体餐食分量，减脂用户难以坚持。第二类方案是手动记录类应用，要求用户每餐输入食物名称与分量，录入成本高、数据不全，多数用户在数周内放弃。第三类方案是外卖平台的商家热量标注，目前覆盖率低、各商家口径不一，且只标注总热量，无法回答“这一份里的米饭、酱汁各占多少热量”。"}, {"kind": "p", "text": "综合来看，市场缺口清晰：用户需要的不是“事后查表”，而是“看见即知”的即时热量感知——在看见食物的瞬间，就知道它的总热量、构成明细与减脂吃法。"}, {"kind": "p", "text": "策划思路与产品定位"}, {"kind": "p", "text": "人工智能技术已为这一缺口提供了成熟的解决路径。食物图像识别模型可以识别菜品与食材；权威营养数据库可以支撑热量查询；大语言模型可以生成个性化的减脂建议；推荐系统可以根据用户剩余热量推荐合适的外卖。这些技术叠加，足以构建“识别—建议—记录—规划—推荐”的完整闭环。"}, {"kind": "p", "text": "本策划案据此提出“热量镜”产品：以浏览器插件为核心载体，用户看到食物（网页外卖、美食图文、菜谱）时，通过预设手势或快捷键唤起划选识别，弹窗即展示热量明细；移动应用承载一日热量规划与记录；智能电子秤解决自制餐称重痛点；应用首页按当日热量推荐外卖，并向商家开放推广位。产品价值主张是：让每一餐的热量看得见、管得住。"}, {"kind": "p", "text": "目标用户与需求分析"}, {"kind": "p", "text": "目标用户画像"}, {"kind": "p", "text": "产品以减脂控重人群为核心用户。以体质指数（BMI）衡量，24.0至27.9为超重，28.0及以上为肥胖，加上BMI正常但追求形体管理的人群，潜在用户规模庞大。按需求强度与付费意愿，可将目标用户分为三类（见表1）。"}, {"kind": "p", "text": "表1　目标用户画像与核心需求"}, {"kind": "p", "text": "用户分层 ｜ 人群特征 ｜ 核心需求 ｜ 付费意愿"}, {"kind": "p", "text": "核心用户 ｜ 减脂控重人群：BMI超标或有明确减重目标 ｜ 每餐热量可量化、减脂建议可执行 ｜ 高，愿为工具与硬件付费"}, {"kind": "p", "text": "次核心用户 ｜ 健身运动人群：增肌减脂、控制饮食结构 ｜ 热量与蛋白质记录准确 ｜ 中高，注重数据质量"}, {"kind": "p", "text": "延伸用户 ｜ 健康管理人群：慢病风险人群、为孩子把关的家长 ｜ 热量与营养结构提示 ｜ 中，关注长期健康"}, {"kind": "p", "text": "核心需求与使用场景"}, {"kind": "p", "text": "围绕“看见热量—记录热量—管理热量”的主线，可识别出四类高频场景。场景一：刷外卖平台或美食内容时，用户希望划选菜品即刻看到热量与成分；场景二：就餐前，用户希望用智能电子秤拍照称重，精准记录自制餐的热量与营养；场景三：全天，用户希望看到当日已摄入热量与剩余配额，避免超标；场景四：点外卖前，用户希望首页按当日剩余热量推荐合适的商家与菜品，并方便领取优惠。"}, {"kind": "p", "text": "产品方案设计"}, {"kind": "p", "text": "产品定位与价值主张"}, {"kind": "p", "text": "“热量镜”是一款面向减脂控重人群的AI热量识别与饮食管理产品，由浏览器插件、移动应用与智能电子秤三部分组成。与现有“查表类”“记录类”工具不同，产品的核心差异在于“即时感知”：用户不需要查找与录入，看见食物即可获得热量答案，并把每一次识别自动沉淀为个人饮食数据，反哺热量规划与推荐。"}, {"kind": "p", "text": "产品整体架构"}, {"kind": "p", "text": "产品整体架构自下而上分为合作生态、安全与隐私底座、数据层、智能层、应用层与用户触点六部分（见图3）。用户触点包括浏览器插件、移动App与智能电子秤；应用层承载热量弹窗、一日规划、首页推荐与电子秤功能；智能层是全部AI能力的载体；数据层提供食物成分表、外卖记忆库与用户画像支撑；安全与隐私底座贯穿全程保障数据合规；合作生态连接外卖平台、商家、硬件供应链与内容方。"}, {"kind": "image", "src": "assets/5beb8769dbcdaebb.webp"}, {"kind": "p", "text": "图3　“热量镜”产品整体架构"}, {"kind": "p", "text": "数据来源：根据本策划案方案设计整理。"}, {"kind": "p", "text": "核心功能模块"}, {"kind": "p", "text": "产品包含五大核心功能模块。模块一：插件划选识别。用户通过预设手势或快捷键唤起划选框，框选网页中的食物图片区域，系统自动识别食物并弹出热量结果。模块二：热量明细弹窗。弹窗展示四层信息：总热量、每100克热量、食材热量明细（米饭、肉类、蔬菜分别多少）、酱汁热量明细，并给出“怎么吃可以减少热量”的AI建议，如“酱汁减半可少摄入约80千卡”“油炸换清蒸可减约120千卡”。模块三：一日热量规划。用户设定每日热量目标后，系统按早中晚与加餐分配配额，每记录一餐自动扣减并显示剩余热量，接近超标时预警。模块四：智能电子秤。区别于普通秤，具备三项能力：拍照识图（放上食物拍照即自动识别并称重）、外卖记忆（记住某家外卖的总重、包装盒重与食物净重，去皮自动完成）、盘子记忆（记住常用盘碗重量，自制餐称重免去皮）。模块五：首页外卖推荐。应用首页依据当日剩余热量推荐适配的商家与菜品，商家可购买推广位获得曝光。"}, {"kind": "p", "text": "人工智能技术应用方案"}, {"kind": "p", "text": "人工智能贯穿“识别、估算、建议、规划、推荐、迭代”全链路，是本产品区别于传统饮食工具的核心差异所在。本章按技术链路逐项说明AI的运用方式（各技术与功能的对应关系见表2）。"}, {"kind": "p", "text": "食物图像识别：从“看见”到“认出”"}, {"kind": "p", "text": "插件划选到食物图像后，先由目标检测模型定位餐盘、碗碟与主要食物区域，再由图像分割模型区分主菜、配菜、主食、酱汁与饮品等类别，最后由细粒度分类模型识别具体食物种类，如“黄焖鸡米饭”“宫保鸡丁”“全糖珍珠奶茶”。针对外卖平台的餐品图、美食博主的实拍图等不同图像风格，模型通过多风格数据增强提升泛化能力；对识别置信度较低的图像，系统允许用户点选候选结果进行二次确认，并以此作为增量训练样本。"}, {"kind": "p", "text": "营养数据库检索与热量估算：从“认出”到“算准”"}, {"kind": "p", "text": "识别出食物种类后，系统检索以《中国食物成分表》为基础、叠加主流连锁品牌公开营养数据的营养数据库，获得每100克的热量、蛋白质、脂肪与碳水化合物数据。针对分量估算难题，系统采用视觉重量估算模型：根据图像中的餐盘大小、常见餐具参照物与同类餐品的历史数据，估算食物重量，进而计算总热量；同时根据外卖包装与酱汁的分项数据，拆解出“食物热量+酱汁热量”的构成。估算结果会标注置信度，允许用户通过电子秤称重进行校正。"}, {"kind": "p", "text": "大模型生成减脂建议：从“算热量”到“教你怎么吃”"}, {"kind": "p", "text": "在热量数据基础上，大语言模型生成可执行的减脂建议，回答“怎么吃可以减少热量”。建议覆盖三类策略：替换，如把白米饭换成糙米饭、把油炸小食换成清蒸；减量，如米饭减半、酱汁单独盛放只蘸不吃；时机，如把高热量餐安排到消耗更大的时段。技术实现上采用检索增强生成（RAG）接入权威营养学知识，并配置安全护栏与防幻觉机制，确保建议科学、克制、不越医疗边界；建议同时标注可量化的热量节省，如“酱汁减半约省80千卡”。"}, {"kind": "p", "text": "热量规划引擎：从“单餐”到“全天”"}, {"kind": "p", "text": "热量规划引擎负责把单次识别结果整合为全天热量账本。用户设定每日热量目标（如1600千卡）后，引擎依据体重、活动水平与减重速率生成每日目标区间，并按“早餐30%、午餐40%、晚餐20%、加餐10%”的模板分配配额；每记录一餐，配额实时扣减并可视化剩余热量；当剩余配额不足或某餐明显超标时，引擎触发预警并给出补救建议，如“晚餐建议以蔬菜与蛋白为主”。引擎还支持周期性评估：每周根据实际摄入与体重变化，动态调整每日目标。"}, {"kind": "p", "text": "外卖记忆与个性化校准：从“通用估算”到“越用越准”"}, {"kind": "p", "text": "这是产品区别于通用热量工具的关键能力。系统建立外卖记忆库，记录用户常点商家的餐品重量数据：某家店的黄焖鸡米饭总重约620克、包装盒重约180克、食物净重约440克；下次识别同一餐品时直接调用记忆数据，无需重新估算。用户使用智能电子秤称重时，真实重量自动回流传入记忆库并校准视觉估算模型，形成“越用越准”的个人化数据飞轮。"}, {"kind": "p", "text": "首页推荐与商家匹配：从“管理热量”到“选择食物”"}, {"kind": "p", "text": "推荐系统依据用户当日剩余热量与营养偏好，从合作商家中筛选适配菜品，在应用首页形成“今日可以这样吃”的推荐位。推荐遵循两条约束：热量适配，推荐菜品热量不超过剩余配额；营养均衡，尽量覆盖蛋白质与蔬菜。对符合用户热量目标的菜品，展示热量标签与优惠信息。商家通过竞价获得推荐位曝光，系统对推广内容标注“推广”标识，保证推荐信息透明。"}, {"kind": "p", "text": "持续迭代：反馈驱动的AI闭环"}, {"kind": "p", "text": "产品以数据飞轮实现持续迭代（见图4）。每次识别、记录、称重与推荐点击都会回流系统：识别结果经用户纠正确认后成为训练样本；电子秤称重数据校准估算模型；推荐点击与转化数据优化推荐策略；减脂效果（体重、体围变化）最终反馈至热量目标设定。随着数据积累，模型对“这一餐到底多少热量、怎么吃更省热量”的答案越来越准。"}, {"kind": "image", "src": "assets/fe425d8fa4a78bbc.webp"}, {"kind": "p", "text": "图4　“热量镜”AI服务闭环：从看见热量到管理热量"}, {"kind": "p", "text": "数据来源：根据本策划案方案设计整理。"}, {"kind": "p", "text": "表2　AI技术与产品功能映射"}, {"kind": "p", "text": "AI技术 ｜ 产品功能 ｜ 解决的痛点"}, {"kind": "p", "text": "目标检测与图像分割 ｜ 插件划选识别 ｜ 看见食物却无法判断种类"}, {"kind": "p", "text": "视觉重量估算模型 ｜ 热量估算 ｜ 无法判断分量与总热量"}, {"kind": "p", "text": "大语言模型＋RAG ｜ AI减脂建议 ｜ 不知道怎么吃更少热量"}, {"kind": "p", "text": "规则与规划引擎 ｜ 一日热量规划 ｜ 全天热量无法掌控"}, {"kind": "p", "text": "记忆库与数据校正 ｜ 外卖记忆、电子秤校准 ｜ 估算不准、称重繁琐"}, {"kind": "p", "text": "推荐系统 ｜ 首页外卖推荐 ｜ 不知道该点什么外卖"}, {"kind": "p", "text": "商业模式设计"}, {"kind": "p", "text": "收入模式"}, {"kind": "p", "text": "产品以“工具免费、硬件与商业服务变现”为原则，设置四类收入来源（见表3）。硬件销售是主要变现渠道：智能电子秤以“拍照识图＋外卖记忆＋盘子记忆”形成差异化卖点，用户购买后绑定应用使用；商家广告费来自首页推荐位，商家按展示或点击付费，在用户剩余热量允许的范围内获得曝光；商家联名合作是与连锁餐饮品牌推出“多次卡”与套餐优惠，用户通过应用购买核销，产品按交易额抽成；会员订阅作为补充收入，提供深度数据报告与个性化营养方案。"}, {"kind": "p", "text": "表3　收入模式设计"}, {"kind": "p", "text": "收入来源 ｜ 产品形态 ｜ 说明"}, {"kind": "p", "text": "硬件销售 ｜ 智能电子秤 ｜ 拍照识图、外卖记忆、盘子记忆，绑定应用使用"}, {"kind": "p", "text": "商家广告费 ｜ 首页推荐位 ｜ 按展示/点击付费，依据剩余热量推荐"}, {"kind": "p", "text": "商家联名 ｜ 多次卡、套餐优惠 ｜ 用户应用内购买核销，按交易额抽成"}, {"kind": "p", "text": "会员订阅 ｜ 深度报告与营养方案 ｜ 补充收入，增强用户留存"}, {"kind": "p", "text": "合作生态"}, {"kind": "p", "text": "产品与四类伙伴建立生态协同：外卖平台提供餐品与营养数据接口；餐饮商家参与热量标注、推荐位与联名合作；硬件供应链保障智能电子秤的研发与量产；健身与减脂内容方提供知识内容与传播渠道。生态协同既提升热量数据的完整度，也扩大商业变现空间。"}, {"kind": "p", "text": "可行性分析"}, {"kind": "p", "text": "技术可行性"}, {"kind": "p", "text": "方案所需技术均已商用成熟：食物图像识别有公开数据集与开源模型支撑；《中国食物成分表》等营养数据库公开可获取；大语言模型可通过API快速接入；智能电子秤的图像识别与称重模块供应链成熟。项目采用“插件先行、硬件渐进”的路线，先以浏览器插件验证识别与记录闭环，再推进电子秤硬件与推荐商业化，显著降低启动门槛。"}, {"kind": "p", "text": "市场可行性"}, {"kind": "p", "text": "减重控重市场空间广阔且增长确定。以“体重管理”为核心的“减重经济”成为消费新趋势，智能体重秤的销量同比增长超过5倍，消费者正从“凭感觉减重”转向“数据驱动管理”；与此同时，健康饮食需求快速扩张，健康轻食类订单占比从2020年的12%攀升至2025年的25%，2025年国内轻食市场规模预计突破1200亿元。减脂控重人群庞大、付费意愿明确，为本产品提供了坚实的市场基础。"}, {"kind": "p", "text": "合规与伦理边界"}, {"kind": "p", "text": "产品严格定位为“健康信息提示”而非“医疗建议”，不提供疾病诊断与治疗承诺；热量估算结果标注估算口径与置信度，避免绝对化表述；商家推广内容一律标注“推广”标识，防止广告与内容混淆；用户饮食与健康数据遵循最小化采集、加密存储与知情同意原则，为长期运营保驾护航。"}, {"kind": "p", "text": "推广与运营策略"}, {"kind": "p", "text": "新媒体传播策略"}, {"kind": "p", "text": "传播策略以“场景化种草”为核心。内容层面打造“热量揭秘”系列短视频，如“你以为的低卡外卖实测”“酱汁到底多能藏热量”，用可视化数据制造反差感；种草层面与减脂健身、美食探店类博主合作实测插件，发起“晒出你的热量弹窗”话题活动；插件本身自带传播属性，用户在社交平台分享热量截图即可自然获客。"}, {"kind": "p", "text": "用户增长与留存"}, {"kind": "p", "text": "增长路径遵循“免费插件引流、硬件转化、数据留存”的逻辑。以免费划选识别功能降低使用门槛，以电子秤的差异化能力推动付费转化，以“热量记录连续打卡”与“体重变化曲线”作为留存抓手，配合老带新激励与商家联名优惠，形成多元增长组合。"}, {"kind": "p", "text": "风险分析与应对"}, {"kind": "p", "text": "本方案在推进过程中面临五类主要风险，逐一设计应对策略（见表4）。"}, {"kind": "p", "text": "表4　风险分析与应对策略"}, {"kind": "p", "text": "风险类别 ｜ 主要风险 ｜ 应对策略"}, {"kind": "p", "text": "技术风险 ｜ 食物识别与热量估算准确率不足 ｜ 标注置信度；支持人工校正；电子秤称重回流校准"}, {"kind": "p", "text": "数据风险 ｜ 商家餐品数据造假或标注失真 ｜ 多源交叉验证；标注估算口径；用户反馈纠错机制"}, {"kind": "p", "text": "合规风险 ｜ 热量建议越界为医疗建议 ｜ 严格定位健康提示；设置营养顾问与合规审核"}, {"kind": "p", "text": "商业风险 ｜ 商家对广告效果存疑 ｜ 按点击/转化计费；提供可量化投放报告"}, {"kind": "p", "text": "硬件风险 ｜ 电子秤成本高、销量不及预期 ｜ 先软件后硬件；采用轻量方案控制成本"}, {"kind": "p", "text": "实施规划"}, {"kind": "p", "text": "阶段规划"}, {"kind": "p", "text": "项目按三个递进阶段推进（见表5）。第一阶段完成插件MVP：上线划选识别、热量弹窗与基础营养库，在小范围减脂社群内测打磨识别准确率；第二阶段上线移动应用：实现一日热量规划与记录，推出智能电子秤硬件；第三阶段商业化拓展：开放首页推荐位与商家广告、推进联名多次卡合作，进入规模化运营。"}, {"kind": "p", "text": "表5　三阶段实施规划"}, {"kind": "p", "text": "阶段 ｜ 时间 ｜ 核心任务 ｜ 里程碑"}, {"kind": "p", "text": "第一阶段 ｜ 0—6个月 ｜ 浏览器插件MVP，划选识别与热量弹窗 ｜ 内测用户1000人，识别准确率达标"}, {"kind": "p", "text": "第二阶段 ｜ 6—12个月 ｜ App上线，一日热量规划与电子秤硬件 ｜ 电子秤量产，规划功能上线"}, {"kind": "p", "text": "第三阶段 ｜ 12—24个月 ｜ 商家推荐、广告与联名合作 ｜ 广告与联名收入落地，规模化运营"}, {"kind": "p", "text": "团队与资源"}, {"kind": "p", "text": "团队以产品、算法、工程与运营为核心岗位，辅以营养顾问与合规人员。初期以10人左右的轻量团队推进：食物识别模型可基于开源模型微调，营养数据库采用公开权威数据，大模型能力通过API接入，硬件通过供应链合作生产，确保以较低资源投入完成从0到1的验证。"}, {"kind": "p", "text": "结论"}, {"kind": "p", "text": "本策划案围绕减脂控重人群“热量不可见”这一真实、高频、可感知的生活痛点，提出以人工智能为核心的“热量镜”产品方案。方案以浏览器插件实现“看见即知”的即时热量感知，以热量规划引擎实现全天管理，以智能电子秤实现精准称重，以首页推荐打通商家商业闭环，将AI能力落实到识别、估算、建议、规划、推荐与迭代六个环节，直接回应了现有工具“查表费时、记录难坚持、标注不可信”的缺口。"}, {"kind": "p", "text": "在技术、市场与合规条件均可行的前提下，建议项目以插件MVP切入，以真实使用数据驱动识别准确率与商业模式的迭代，逐步实现“让每一餐的热量看得见、管得住”的项目愿景。"}]}, {"name": "AI时代自然人人格权保护的困境及解决思路", "tab": "AI人格权", "blocks": [{"kind": "p", "text": "姓名：罗语墨"}, {"kind": "p", "text": "近年来，以AI换脸、语音合成、虚拟数字人为代表的深度合成技术快速普及，仅凭一张照片或一段录音，即可生成足以以假乱真的视频、配音和虚拟形象。技术在提升内容生产效率的同时，也使自然人的肖像、声音、姓名、名誉等人格利益面临前所未有的侵害风险。我国《民法典》虽将人格权独立成编，并对肖像权、声音保护作出规定，但面对算法合成带来的新样态，现行规则在权利界定、侵权认定和救济落实等方面仍存在不适配之处。梳理AI时代人格权保护的现实困境并探讨解决思路，具有现实意义。"}, {"kind": "p", "text": "一、AI时代人格权保护面临的主要困境"}, {"kind": "p", "text": "（一）侵权手段隐蔽，身份识别与举证困难"}, {"kind": "p", "text": "深度合成内容由算法在海量素材基础上拼接生成，被侵权人往往在合成视频已经传播后才发现自身形象或声音被使用。依据《民法典》第一千零二十三条第二款，自然人声音参照肖像权保护，以“可识别性”为前提；但AI合成形象经过五官替换、音色模仿和后期处理后，与本人身份的对应关系往往需要借助技术鉴定才能确认，普通权利人缺乏取证能力，侵权链条上的模型开发者、平台运营者和内容使用者之间的责任也不易划分。"}, {"kind": "p", "text": "（二）人格利益客体交叉，保护边界模糊"}, {"kind": "p", "text": "AI侵权通常并非单一侵害某一项权利：换脸视频可能同时涉及肖像权、名誉权和隐私权；以他人姓名、头像和人格特点创设AI陪伴角色，则同时触及姓名权、肖像权与一般人格权；合成声音用于带货、配音，又会与个人信息权益发生交织。传统人格权分项保护的框架，在人格形象被整体投射到虚拟角色的场景下，难以直接套用。"}, {"kind": "p", "text": "（三）授权同意缺失，财产权约定不能替代人格授权"}, {"kind": "p", "text": "在演艺、配音、直播等合作中，双方常约定录音、录像制品的财产权利归属于公司或平台，但这种知识产权约定并不当然包含对自然人肖像、声音进行AI训练和合成使用的授权。人格权益与财产权益相互独立，权利人未就AI化使用单独知情同意的，使用者不能以享有制品著作权为由获得合法来源。"}, {"kind": "p", "text": "（四）损害扩散迅速，事后救济相对滞后"}, {"kind": "p", "text": "合成内容一旦进入社交平台，即可被二次剪辑、批量转发，名誉贬损和精神损害的范围持续扩大；而现行救济以停止侵害、赔礼道歉、赔偿损失为主，从发现侵权、取证、起诉到内容删除往往周期较长，对已经扩散的虚假内容缺乏快速删除和澄清辟谣的联动机制，损害后果难以及时回转。"}, {"kind": "p", "text": "二、司法实践中的典型案例"}, {"kind": "p", "text": "近年法院已通过多起生效裁判回应上述问题，按受侵害权利类型可归纳为以下几类。"}, {"kind": "p", "text": "（一）肖像权与个人信息权益"}, {"kind": "p", "text": "在杭州互联网法院审理的楼某某诉上海某公司“AI换脸”App案中，被告未经同意将原告古风视频作为付费换脸模板供用户使用，法院认定侵害肖像权，判令赔礼道歉并赔偿损失共计5000元。在最高人民法院发布的利用网络、信息技术侵害人格权典型案例中，彭某某诉某软件运营公司案判决认定，软件以营利为目的上架原告肖像供用户“换脸”，侵害肖像权，判令赔礼道歉并赔偿3000元。在北京互联网法院2025年发布的廖某诉某科技文化公司案中，被告未经授权使用古风博主的系列视频制作换脸模板，法院认定其侵害个人信息权益，判令书面致歉并赔偿精神损失及抚慰金。"}, {"kind": "p", "text": "（二）声音权益"}, {"kind": "p", "text": "在北京互联网法院审理的殷某桢诉北京某智能科技公司等人格权纠纷案〔（2023）京0491民初12142号，2024年4月判决〕中，配音演员的声音被用于AI文本转语音产品并在平台对外出售；法院认为AI合成声音与原告音色、语调、发音风格高度一致，具有可识别性，落入声音权益保护范围，判令被告书面赔礼道歉，并由相关公司连带赔偿经济损失25万元。在杭州市滨江区人民法院审理的周某诉理某文化公司案中，公司将离职员工录音素材用于AI训练并合成虚拟角色配音商用，法院认定录音制品著作权不包含声音AI化使用的授权，判令停止侵权、赔偿经济损失2万元并出具书面道歉。在北京互联网法院审理的李女士诉某文化传媒公司案中，商家未经授权使用原告肖像及AI合成声音制作带货视频，法院认定侵害肖像权和声音权益，经营者未尽审查注意义务承担连带责任，判令赔礼道歉并赔偿经济损失及维权合理支出12万元。"}, {"kind": "p", "text": "（三）名誉权、姓名权与一般人格权"}, {"kind": "p", "text": "在北京互联网法院2025年发布的程某诉孙某案中，被告未经同意使用AI软件将原告微信头像生成衣着暴露、身体畸形的动漫风格图片，发至摄影交流微信群并私信原告；法院认定群发行为侵害肖像权、名誉权，私信行为侵害一般人格权，判令被告在朋友圈连续48小时发布致歉声明、出具书面致歉信，并赔偿精神损害抚慰金1元。在北京互联网法院审理的何某诉某软件公司案中，被告以公众人物的姓名、肖像创设可被用户“调教”的AI陪伴角色，法院认定其构成对姓名权、肖像权和一般人格权的侵害。"}, {"kind": "p", "text": "（四）个人信息保护公益诉讼"}, {"kind": "p", "text": "在浙江省杭州市萧山区人民检察院提起的虞某AI换脸侵犯公民个人信息民事公益诉讼案中，被告以牟利为目的，未经同意收集互联网上的他人人脸信息用于AI换脸；杭州互联网法院于2023年8月判决判令被告停止侵权、删除群组中留存的全部涉案个人信息，在国家级媒体刊登赔礼道歉声明，并支付侵害社会公共利益的损害赔偿款6万元。"}, {"kind": "p", "text": "上述案例表明，司法实践坚持“人类主体”立场：AI只是工具，未经同意对他人肖像、声音、姓名等人格形象进行合成使用，仍应承担人格权侵权责任；责任主体既包括直接使用者，也包括未尽审查义务的平台和经营者。"}, {"kind": "p", "text": "三、AI时代人格权保护的解决思路"}, {"kind": "p", "text": "（一）细化立法与裁判规则"}, {"kind": "p", "text": "在《民法典》既有框架下，进一步明确AI合成的肖像、声音只要具有可识别性即受人格权保护，细化深度伪造、声音模仿、虚拟角色创设等新型侵权样态的构成要件；同时明确肖像、声音用于模型训练和合成使用，必须取得权利人单独、明确的知情同意，概括性授权不宜推及AI化使用。"}, {"kind": "p", "text": "（二）压实平台责任，强化技术治理"}, {"kind": "p", "text": "落实《互联网信息服务深度合成管理规定》和《生成式人工智能服务管理暂行办法》的要求，深度合成服务提供者应对生成内容添加显式标识和隐式水印，保留溯源信息；平台应建立侵权投诉快速响应通道，对经认定的换脸、合成配音等内容及时采取下架、断开链接等措施，并配合澄清辟谣。"}, {"kind": "p", "text": "（三）健全授权与维权机制"}, {"kind": "p", "text": "推动在演出、配音、直播等合同中对肖像、声音素材的使用范围作出分级约定，明确是否允许用于AI训练、合成和商业推广；探索由行业组织或集体管理机构代表权利人开展授权谈判与维权诉讼，降低个体举证和诉讼成本。"}, {"kind": "p", "text": "（四）完善多元救济方式"}, {"kind": "p", "text": "构建“投诉—鉴定—删除—辟谣”的快速响应链条，缩短侵权内容处置周期；在精神损害赔偿和经济损失计算中，综合考虑侵权人的过错程度、合成内容的传播范围、获利情况以及对权利人社会评价和生活安宁的影响，使救济与损害后果相匹配。"}, {"kind": "p", "text": "结语"}, {"kind": "p", "text": "人工智能本身是服务于人的工具，法律的任务不是阻碍技术创新，而是在技术应用中维护人的主体地位与人格尊严。面对人格权保护的新问题，需要立法细化、司法裁判、平台治理与行业自律协同推进，在鼓励AI技术健康发展的同时，为自然人的肖像、声音和人格形象守住底线。"}, {"kind": "p", "text": "参考文献"}, {"kind": "p", "text": "[1] 彭桂兵, 张凤逸. “深度伪造”侵犯肖像权问题研究[J]. 湖南师范大学社会科学学报, 2023, 52(6): 118-126."}, {"kind": "p", "text": "[2] 张惠彬, 侯仰瑶. 从技术到法律：AI换脸短视频的侵权风险与规范治理[J]. 北京科技大学学报(社会科学版), 2024, 40(1): 124-132."}, {"kind": "p", "text": "[3] 刘文涛. AI换脸技术的应用风险及法律规制[J]. 电子科技大学学报(社科版), 2024, 26(2): 60-69."}, {"kind": "p", "text": "[4] 蔡葵. AI翻唱：著作权侵权、人格权侵权还是数据法违规？[J]. 人权法学, 2026, 5(3): 58-74."}, {"kind": "p", "text": "[5] 全国人民代表大会. 中华人民共和国民法典[Z]. 2020-05-28."}, {"kind": "p", "text": "[6] 国家互联网信息办公室, 工业和信息化部, 公安部. 互联网信息服务深度合成管理规定[EB/OL]. (2022-11-25)[2026-12-01]. https://www.gov.cn/zhengce/zhengceku/2022-12/12/content_5731431.htm."}, {"kind": "p", "text": "[7] 国家互联网信息办公室, 国家发展和改革委员会, 教育部, 等. 生成式人工智能服务管理暂行办法[EB/OL]. (2023-07-13)[2026-12-01]. http://www.cac.gov.cn/2023-07/13/c_1690898327029107.htm."}]}],projects=[{"title": "她的行军", "type": "交互式三维叙事", "desc": "以三维场景展开的互动叙事。进入作品，可以沿空间线索继续探索。", "url": "https://hualala25.github.io/her-march/", "img": "assets/6a47520c970a2f93.webp", "mark": ""}, {"title": "你当像鸟飞往你的山", "type": "交互式名著解说", "desc": "围绕塔拉·韦斯特弗的回忆录制作的交互式名著解说，将阅读线索组织成一段可浏览的场景旅程。", "url": "https://hualala25.github.io/Assignment1/", "img": "assets/dd008018013bc2c7.webp", "mark": ""}, {"title": "倒扣的王牌", "type": "电影解读", "desc": "从比利·怀尔德 1951 年的《倒扣的王牌》进入矿难现场，观察新闻报道、围观人群与事件之间的关系。", "url": "https://hualala25.github.io/Assignment4/", "img": "", "mark": "Ace in the Hole"}, {"title": "duskfolio", "type": "交互作品集", "desc": "黄昏窗边的书桌上摆着三本册子。改编自 qzz0518/sasshi，用实时物理呈现课程作业、论文与个人资料。", "url": "https://hualala25.github.io/Assignment2/", "img": "", "mark": "Duskfolio"}];projects.push(...[{"title": "一袋作品", "type": "个人作品集", "desc": "以布艺桌面组织精选作品、个人介绍和创作手记。", "url": "作品原件/复刻/index.html", "img": "assets/d3fd0d1b3d3045ca.webp", "mark": "Folio", "tab": "一袋作品"}, {"title": "信息滤芯", "type": "传播理论交互作品", "desc": "把关人理论的交互演示，围绕信息如何被筛选展开。", "url": "作品原件/Assignment3/index.html", "img": "assets/c20997c7572a92cc.webp", "mark": "Folio", "tab": "信息滤芯"}, {"title": "今日无事", "type": "交互式庭院", "desc": "走进一座随时间、季节和天气变化的小院，看看木屋，在院子里添些东西。", "url": "作品原件/今日无事/index.html", "img": "assets/4e983f7793799968.webp", "mark": "Folio", "tab": "今日无事"}, {"title": "作品集 · 模板习作", "type": "网页设计模板", "desc": "包含中英文介绍、作品、手记与联系入口的个人作品集模板。署名罗语墨，联系区提供个人邮箱。", "url": "作品原件/复刻/作品集.html", "img": "", "mark": "Folio", "tab": "模板习作"}]);let current='',prevYaw=.25,openedBefore=false,remember={works:0,research:0,memo:0};
let metBear=false;
function pose(){
 if(renderer && matchMedia('(pointer:coarse)').matches){
  const ratio=Math.min(devicePixelRatio,focus?3:1.25,Math.sqrt(4200000/Math.max(1,view.clientWidth*view.clientHeight)));
  if(Math.abs(renderer.getPixelRatio()-ratio)>.01)renderer.setPixelRatio(ratio);
 }
 const first=document.querySelector('#firstBear'),hint=document.querySelector('#objectHint');
 if(first)first.hidden=metBear||!!focus;
 if(hint){const tips={works:'拖动页角翻页，或点右侧纸签选作品。',research:'点右侧纸签选论文，拖动书页继续读。',memo:'点输入处写待办，完成后勾选。',pen:'在便签上拖动笔尖写字，撕下后点包面贴好。',about:'读完名片，点「挂回去」继续探索。',phone:'按 OK 打开菜单，用方向键选择「简历」。'};
 hint.textContent=tips[focus]||'';hint.hidden=!hint.textContent;}
document.querySelector('#pose').textContent=focus?names[focus]:'拖动旋转';document.querySelector('#unfold').textContent=opened?'合上创作包　↙':'打开创作包　↗'}
function toggleBag(){if(focus||panel.open)leave();if(!renderer)return openPanel('index');opened=!opened;pose()}
let pitch=null,skipOrbitClick=false,tracking=null;
function canOrbit(){return !focus&&!placing&&!panel.open}
function orbit(dir){if(canOrbit())yaw+=dir*Math.PI/6}
function resetView(){if(canOrbit()){yaw=.25;pitch=null}}
function tilt(delta){pitch=Math.max(-.11,Math.min(1.39,(pitch??(opened?.34:.18))+delta))}
function bindBagOrbit(canvas){
 canvas.setAttribute('aria-label','创作包，拖动或用方向键旋转，Home 返回正面');
 function release(e){if(!tracking||tracking.id!==e.pointerId)return;skipOrbitClick=tracking.drag;tracking=null;canvas.classList.remove('orbiting')}
 canvas.addEventListener('pointerdown',e=>{
  skipOrbitClick=false;if(!canOrbit()||!e.isPrimary||e.button!==0)return;
  tracking={id:e.pointerId,x:e.clientX,y:e.clientY,drag:false}
 });
 canvas.addEventListener('pointermove',e=>{
  if(!tracking||tracking.id!==e.pointerId)return;
  if(!canOrbit()){release(e);return}
  const dx=e.clientX-tracking.x,dy=e.clientY-tracking.y;
  if(!tracking.drag&&Math.hypot(dx,dy)<6)return;
  if(!tracking.drag){tracking.drag=true;canvas.setPointerCapture(e.pointerId);canvas.classList.add('orbiting')}
  const r=canvas.getBoundingClientRect();yaw-=dx*2*Math.PI/Math.max(280,r.width*.9);tilt(dy*2/Math.max(260,r.height));
  tracking.x=e.clientX;tracking.y=e.clientY;e.preventDefault()
 });
 for(const t of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(t,release);
 canvas.addEventListener('keydown',e=>{if(!canOrbit())return;switch(e.key){case 'ArrowLeft':orbit(-1);break;case 'ArrowRight':orbit(1);break;case 'ArrowUp':tilt(.12);break;case 'ArrowDown':tilt(-.12);break;case 'Home':resetView();break;default:return}e.preventDefault()});
 canvas.addEventListener('click',e=>{if(skipOrbitClick){skipOrbitClick=false;e.stopImmediatePropagation();e.preventDefault()}},true)
}
function choose(k){if(k==='bear'){metBear=true;opened=true;}if(!openingBook&&phonePhase!=='stored')stowPhone();if(openingBook)document.body.classList.remove('phoneview');stopNote();if(!names[k])return;clearTimeout(timer);resetFlight();if(!focus){prevYaw=yaw;openedBefore=opened}opened=true;focus=k;yaw=({bear:.21,works:.10,research:-.19,memo:-.24,pen:.30,about:.02,phone:0})[k];document.body.dataset.mode=k;if(panel.open)panel.close();pose();if(k==='phone')takePhone();else if(bookKeys.includes(k))flyBook(k);else if(k==='pen')pickNote();else if(k==='bear')display(k);else timer=setTimeout(()=>display(k),motion?0:300)}
function switchTo(k){choose(k)}
function leave(){if(bookReturn&&['research','works'].includes(focus)){resumePhone();return}if(focus==='phone'&&phonePhase!=='stored'){returnPhone();return}stopNote();clearTimeout(timer);resetFlight();if(panel.open)panel.close();let old=focus;focus=null;current='';document.body.dataset.mode='';if(old){yaw=prevYaw;opened=openedBefore}pose();(old&&hotspots[old]&&!hotspots[old].hidden?hotspots[old]:document.querySelector('#unfold')).focus()}
function openPanel(k){if(k!=='index')return choose(k);leave();display(k)}
function display(k){current=k;panel.dataset.kind=k;document.querySelector('#caption').textContent=({works:'SKETCHBOOK',research:'RESEARCH FILE',memo:'DAILY PLANNER',bear:'POCKET FRIEND',pen:'WRITING DESK',about:'CONTACT CARD',index:'OBJECT INDEX'})[k];document.querySelector('#close').textContent=k==='bear'?'道别 ×':k==='works'?'合上本子 ×':k==='research'?'收起文件 ×':k==='memo'?'夹回口袋 ×':k==='pen'?'收笔 ×':k==='about'?'挂回去 ×':'关闭 ×';if(!panel.open){k==='bear'?panel.show():panel.showModal()}renderPanel(k)}
panel.oncancel=e=>{e.preventDefault();leave()};document.addEventListener('keydown',e=>{if(e.key==='Escape'&&(focus||current)&&!panel.matches(':modal'))leave()});panel.onclick=e=>{if(e.target===panel){let b=panel.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)leave()}}
function row(text,act){return '<button class="row" onclick="'+act+'">'+text+'<span>↗</span></button>'}
function renderPanel(k){if(k==='works')return album(remember.works);if(k==='research')return files(remember.research);if(k==='memo')return memo(remember.memo);if(k==='pen')return pad();if(k==='bear')return talk(0);if(k==='about')return tagFace(false);content.innerHTML='<h3>包内目录</h3>'+Object.keys(names).map((n,i)=>row('0'+(i+1)+'　'+names[n],"choose('"+n+"')")).join('')}
const bookKeys=['works','research','memo'];
let flight=null,traveller=null,dayKey=localDay();
function localDay(){let d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
let reading=false,chapterPage=0,taskPage=0,hitAreas=[],draft='',drafting=false;
const cachedPictures=new Map();
function paperSurface(k,w,h){
 const canvas=document.createElement('canvas');canvas.width=1400;canvas.height=Math.round(1400*h/w);
 const texture=new THREE.CanvasTexture(canvas);texture.encoding=THREE.sRGBEncoding;texture.anisotropy=renderer.capabilities.getMaxAnisotropy();
 const sheet=new THREE.Mesh(new THREE.PlaneGeometry(w*.965,h*.948),new THREE.MeshBasicMaterial({map:texture,toneMapped:false}));
 sheet.position.z=.137;sheet.visible=false;models[k].add(sheet);Object.assign(models[k].userData,{sheet,w,h,canvas,texture});
}
function resetFlight(){clearLeaf();document.body.classList.remove('inbook');flight?.kill();flight=null;reading=false;drafting=false;draft='';document.querySelector('#writeInput').blur();if(traveller){let o=models[traveller];o.position.copy(home[traveller]);o.rotation.set(0,0,o.userData.rest);o.userData.lid.rotation.x=0;o.userData.sheet.visible=false;traveller=null}hitAreas=[]}
function flyBook(k){
 let o=models[k];if(!renderer||!o){display(k);return}
 traveller=k;let small=k==='memo',base=home[k];o.userData.sheet.visible=true;paintBook();
 const ready=()=>{reading=true;document.body.classList.add('inbook');current=k;paintBook();renderer.domElement.focus({preventScroll:true})};
 flight=gsap.timeline({defaults:{ease:'power2.inOut'},onComplete:ready});
 flight.to(o.position,{y:base.y+(small?1.1:1.95),duration:.46})
 .to(o.position,{x:0,z:3.25,y:2.65,duration:.55})
 .to(o.rotation,{x:0,z:0,duration:.45},'<')
 .to(o.userData.lid.rotation,{x:-3.04,duration:.45},'-=.06');
 if(motion)flight.progress(1)
}
function paperFlag(group,title,color,index){
 const c=document.createElement('canvas');c.width=640;c.height=224;const g=c.getContext('2d');
 g.fillStyle=color;g.fillRect(0,0,c.width,c.height);
 let seed=1847+index;const rand=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
 for(let i=0;i<3200;i++){g.fillStyle=i%2?'rgba(255,249,229,.18)':'rgba(81,61,53,.075)';g.fillRect(rand()*640,rand()*224,1+rand()*6,1)}
 g.fillStyle='#4d4040';g.font='500 81px "PingFang SC",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(title,382,115,442);
 const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=renderer.capabilities.getMaxAnisotropy();
 const geo=new THREE.PlaneGeometry(.42,.15,24,6),pos=geo.attributes.position,uv=geo.attributes.uv;
 for(let j=0;j<pos.count;j++){const u=uv.getX(j),v=uv.getY(j),free=Math.max(0,(u-.30)/.70);pos.setXYZ(j,-.11+.42*u, .15*(v-.5)+.0012*Math.sin(29*u+index)*Math.abs(2*v-1),.002+free*free*(.011+.005*(v-.5))+free*.003*Math.sin(index))}
 geo.computeVertexNormals();mesh(geo,mat(0xffffff,{map:t,roughness:1,metalness:0,bumpMap:grain('paper'),bumpScale:.00035,side:THREE.DoubleSide}),group)
}

function bookTabs(key,entries,i){
  if(!models[key].userData.tabs){
   const book=models[key],d=book.userData;
   d.tabs=entries.map((article,n)=>{
    const group=new THREE.Group();book.add(group);
    group.position.set(d.w/2-.015,d.h*(.33-.66*n/Math.max(1,entries.length-1)),.127-.013*n);
    const tint=['#dfb8bc','#c2d4bd','#e6d2a0','#bfcbdc'][n%4];
    paperFlag(group,article.tab||['她的行军','鸟与山','倒扣王牌','Duskfolio'][n],tint,n);
    group.scale.y=Math.min(1,6/entries.length);group.userData.article=n;return group
   })
  }
  models[key].userData.tabs.forEach((g,n)=>{g.position.z=n===i?.143:.124-.013*n});
}
function paintBook(){
 if(!traveller)return;const k=traveller,{canvas,texture}=models[k].userData,ctx=canvas.getContext('2d'),W=canvas.width,H=canvas.height;
 hitAreas=[];ctx.fillStyle=k==='memo'?'#f6e6ba':'#f6eddd';ctx.fillRect(0,0,W,H);
 const compact=matchMedia('(max-width: 760px)').matches;const fs=k==='memo'?64:compact?68:43,margin=50;ctx.textBaseline='middle';
 function label(t,x,y,size=fs,color='#45374a',bold=false){ctx.font=(bold?'bold ':'')+size+'px "PingFang SC",sans-serif';ctx.fillStyle=color;ctx.fillText(t,x,y)}
 function lines(str,size,width){ctx.font=size+'px "PingFang SC",sans-serif';let out=[],line='';for(const ch of String(str)){if(ch==='\n'||(line&&ctx.measureText(line+ch).width>width)){out.push(line);line=''}if(ch!=='\n')line+=ch}if(line)out.push(line);return out}
 function button(text,x,y,w,h,action,color='#f4c3db',size=35){ctx.fillStyle=color;ctx.fillRect(x,y,w,h);label(text,x+12,y+h/2,size);hitAreas.push({x,y,w,h,action})}
 const close=()=>leave();if(k==='memo')button('合上 ×',W-285,145,245,150,close,'#eadde8',48);else button('合上 ×',W-173,15,154,57,close,'#eadde8',34);
 if(k==='works'){
  const i=remember.works,v=projects[i];label('作品集　/　0'+(i+1),margin,46,34);
  const top=100,bottom=H-113,iw=compact?0:W*.43;
  ctx.fillStyle=['#935e73','#78896c','#ad514e','#967c9a'][i];ctx.fillRect(margin,top,iw,bottom-top);
  if(v.img){let pic=cachedPictures.get(i);if(!pic){pic=new Image();cachedPictures.set(i,pic);pic.onload=()=>{if(traveller==='works')paintBook()};pic.src=v.img}
   if(compact&&pic.naturalWidth)ctx.drawImage(pic,W-202,H-100,145,85);else if(pic.complete&&pic.naturalWidth){let scale=Math.max(iw/pic.width,(bottom-top)/pic.height);ctx.save();ctx.beginPath();ctx.rect(margin,top,iw,bottom-top);ctx.clip();ctx.drawImage(pic,margin+(iw-pic.width*scale)/2,top+(bottom-top-pic.height*scale)/2,pic.width*scale,pic.height*scale);ctx.restore()}}
  else if(!compact)label(v.mark,margin+24,(top+bottom)/2,54,'#fffaf1',true);
  const x=compact?margin:margin+iw+40,rw=W-x-35;label(v.type,x,top+26,compact?48:33,'#805d79');let y=top+105;
  for(let line of lines(v.title,56,rw)){label(line,x,y,56,'#432f45',true);y+=65}
  for(let line of lines(v.desc,compact?56:38,rw)){label(line,x,y,compact?56:38);y+=compact?68:52}
  button('进入作品 ↗',x,compact?H-96:bottom-68,compact?400:280,compact?84:62,()=>window.open(v.url,'_blank','noopener'),'#d4e5cf',compact?54:35);
  bookTabs('works',projects,i);
 }else if(k==='research'){
  const i=remember.research,c=chapters[i],width=W-125;
  label('罗语墨　/　'+c.tab,margin,45,35,'#755470');
  const step=compact?88:59,count=Math.max(1,Math.floor((H-195)/step)),sheets=[],pending=[];
  function flush(){if(pending.length)sheets.push(pending.splice(0))}
  for(const block of [{text:c.name},...c.blocks]){
   if(block.kind==='image'){flush();sheets.push(block);continue}
   for(const line of lines(block.text,fs,width)){pending.push(line);if(pending.length===count)flush()}
  }
  flush();const pages=sheets.length;chapterPages=pages;chapterPages=pages;chapterPage=Math.min(chapterPage,pages-1);
  const page=sheets[chapterPage];
  if(Array.isArray(page))page.forEach((l,j)=>label(l,margin,117+j*step));
  else{let pic=cachedPictures.get(page);if(!pic){pic=new Image();cachedPictures.set(page,pic);pic.onload=()=>{if(traveller==='research')paintBook()};pic.src=page.src}if(pic.naturalWidth){const scale=Math.min(width/pic.naturalWidth,(H-190)/pic.naturalHeight);ctx.drawImage(pic,margin,95,pic.naturalWidth*scale,pic.naturalHeight*scale)}}
  bookTabs('research',chapters,i);
  button('← 前页',margin,H-74,180,58,()=>turnBy(-1));label((chapterPage+1)+' / '+pages,260,H-44,33);
  button('后页 →',460,H-74,180,58,()=>turnBy(1))
 }else{
  let list=tasks[dayKey]||[],n=5;taskPage=Math.min(taskPage,Math.max(0,Math.ceil(list.length/n)-1));
  label('每日待办',margin,150,92,'#6b4b64',true);label(dayKey,margin,285,68);
  for(const [j,delta] of [[0,-1],[1,1]])button(delta<0?'前一天':'后一天',margin+j*304,350,280,100,()=>{let d=new Date(dayKey+'T12:00:00');d.setDate(d.getDate()+delta);dayKey=[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');taskPage=0;drafting=false;document.querySelector('#writeInput').blur();paintBook()},'#e1e6c6',52);
  list.slice(taskPage*n,(taskPage+1)*n).forEach((t,j)=>{const idx=taskPage*n+j,y=510+j*155;button(t.done?'✓':'□',margin,y,110,110,()=>{t.done=!t.done;persistTasks();paintBook()},'#e5d6ec',66);let ls=lines(t.text,50,1010);ls.slice(0,2).forEach((l,n)=>label(l,205,y+30+55*n,50));button('×',W-115,y,83,95,()=>{list.splice(idx,1);persistTasks();paintBook()},'#f4c5cf',50)});
  const y=H-325;button(drafting?(draft.slice(-17)||'输入中…'):'＋ 写一条待办',margin,y,W-380,115,()=>{let el=document.querySelector('#writeInput');if(!drafting)el.value=draft='';drafting=true;el.focus();paintBook()},'#fffbe6',55);
  button('记下',W-300,y,240,115,saveDraft,'#ffc6d8',58);
  button('←',margin,H-149,150,105,()=>{taskPage=Math.max(0,taskPage-1);paintBook()},'#e5d6ec',55);
  label((taskPage+1)+' / '+Math.max(1,Math.ceil(list.length/n)),275,H-92,50);button('→',525,H-149,150,105,()=>{taskPage=Math.min(Math.max(0,Math.ceil(list.length/n)-1),taskPage+1);paintBook()},'#e5d6ec',55)
 }
 const wash=ctx.createLinearGradient(0,0,0,H);wash.addColorStop(0,'rgba(66,40,38,.15)');wash.addColorStop(.055,'rgba(66,40,38,.03)');wash.addColorStop(.22,'rgba(66,40,38,0)');wash.addColorStop(1,'rgba(66,40,38,.03)');ctx.fillStyle=wash;ctx.fillRect(0,0,W,H);texture.needsUpdate=true
}
function saveDraft(){let text=draft.trim();if(!text)return;(tasks[dayKey]||=[]).push({text,done:false});taskPage=Math.floor((tasks[dayKey].length-1)/5);persistTasks();drafting=false;draft='';let el=document.querySelector('#writeInput');el.value='';el.blur();paintBook()}
let leaf=null,gesture=null,settling=null,ignoreClickUntil=0,chapterPages=1;
function snapshot(){return [remember.works,remember.research,chapterPage,dayKey,taskPage]}
function restore(v){[remember.works,remember.research,chapterPage,dayKey,taskPage]=v;paintBook()}
function navigateLeaf(dir){
 if(traveller==='works'){let n=remember.works+dir;if(!projects[n])return false;remember.works=n}
 else if(traveller==='research'){let n=chapterPage+dir;if(n<0||n>=chapterPages){let c=remember.research+dir;if(!chapters[c])return false;remember.research=c;chapterPage=dir>0?0:1e6}else chapterPage=n}
 else if(traveller==='memo'){let n=taskPage+dir;if(n>=0&&n<Math.ceil((tasks[dayKey]||[]).length/5))taskPage=n;else{let d=new Date(dayKey+'T12:00:00');d.setDate(d.getDate()+dir);dayKey=[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');taskPage=dir>0?0:1e6}}
 paintBook();return true
}
function clearLeaf(){settling?.kill();settling=null;if(leaf){leaf.mesh.removeFromParent();leaf.mesh.geometry.dispose();for(let m of leaf.materials)m.dispose();leaf.tex.dispose();leaf=null}gesture=null}
function beginLeaf(dir,change){
 if(!reading||leaf||drafting)return false;
 const data=models[traveller].userData,before=snapshot(),copy=document.createElement('canvas');copy.width=data.canvas.width;copy.height=data.canvas.height;
 const ctx=copy.getContext('2d');if(dir>0)ctx.drawImage(data.canvas,0,0);
 if(change){change();paintBook()}else if(!navigateLeaf(dir))return false;
 const after=snapshot();if(dir<0){ctx.drawImage(data.canvas,0,0);restore(before)}
 let tex=new THREE.CanvasTexture(copy);tex.encoding=THREE.sRGBEncoding;tex.anisotropy=data.texture.anisotropy;
 const geo=new THREE.PlaneGeometry(data.w*.965,data.h*.948,12,48);
 const front=new THREE.MeshBasicMaterial({map:tex,vertexColors:true,toneMapped:false}),back=new THREE.MeshStandardMaterial({color:0xe0d1b8,roughness:.96,side:THREE.BackSide});
 const colors=new Float32Array(geo.attributes.position.count*3);colors.fill(1);geo.setAttribute('color',new THREE.BufferAttribute(colors,3));
 let mesh=new THREE.Mesh(geo,front);mesh.add(new THREE.Mesh(geo,back));mesh.frustumCulled=false;mesh.children[0].frustumCulled=false;mesh.position.z=.142;models[traveller].add(mesh);
 leaf={mesh,materials:[front,back],tex,before,after,dir,t:0,data};bend(0);return true
}
function bend(progress){
 const l=leaf;if(!l)return;l.t=progress;
 const f=l.dir>0?progress:1-progress,g=l.mesh.geometry,uv=g.attributes.uv,pos=g.attributes.position,col=g.attributes.color,h=l.data.h*.948,w=l.data.w*.965;
 // Integrate a curved strip from the wire binding so that bending preserves the paper length.
 for(let i=0;i<=12;i++){let x=(i/12-.5)*w,y=h/2,z=0;
  for(let j=0;j<=48;j++){let n=j*13+i,u=j/48,angle=Math.PI*f+Math.sin(Math.PI*f)*(.95*(u-.34)+.19*(i/12-.5));pos.setXYZ(n,x,y,z);let shade=.98-.22*Math.abs(Math.sin(angle));col.setXYZ(n,shade,shade,shade);y-=Math.cos(angle)*h/48;z+=Math.sin(angle)*h/48}
 }
 pos.needsUpdate=true;col.needsUpdate=true;g.computeVertexNormals()
}
function finishLeaf(commit){if(!leaf)return;const l=leaf;function done(){restore(commit?l.after:l.before);clearLeaf()}if(motion){done();return}let v={t:l.t};settling=gsap.to(v,{t:commit?1:0,duration:.16+.32*Math.abs((commit?1:0)-v.t),ease:'power2.out',onUpdate:()=>bend(v.t),onComplete:done})}
function turnBy(dir,change){if(beginLeaf(dir,change))finishLeaf(true)}
function bindTurns(canvas){
 const ray=new THREE.Raycaster();
 canvas.addEventListener('pointerdown',e=>{if(!reading||leaf||drafting||!e.isPrimary||e.button!==0)return;const r=canvas.getBoundingClientRect();ray.setFromCamera({x:(e.clientX-r.left)/r.width*2-1,y:1-(e.clientY-r.top)/r.height*2},camera);if(!ray.intersectObject(models[traveller].userData.sheet)[0])return;gesture={id:e.pointerId,x:e.clientX,y:e.clientY,span:Math.max(100,Math.min(r.height*.56,r.width*.52))};canvas.setPointerCapture(e.pointerId)});
 canvas.addEventListener('pointermove',e=>{if(!gesture||gesture.id!==e.pointerId)return;let dx=e.clientX-gesture.x,dy=e.clientY-gesture.y,d=Math.abs(dy)>=Math.abs(dx)?-dy:-dx;if(!leaf&&Math.abs(d)>8){gesture.axis=Math.abs(dy)>=Math.abs(dx)?'y':'x';if(!beginLeaf(Math.sign(d))){gesture=null;return}}if(leaf){d=gesture.axis==='y'?-dy:-dx;bend(Math.max(0,Math.min(1,leaf.dir*d/gesture.span)));e.preventDefault()}});
 const end=e=>{if(!gesture||gesture.id!==e.pointerId)return;gesture=null;if(leaf){ignoreClickUntil=performance.now()+450;finishLeaf(e.type!=='pointercancel'&&leaf.t>.25)}};
 canvas.addEventListener('pointerup',end);canvas.addEventListener('pointercancel',end);
 document.addEventListener('keydown',e=>{if(!reading||drafting||!['ArrowLeft','ArrowRight','PageUp','PageDown'].includes(e.key))return;e.preventDefault();turnBy(['ArrowRight','PageDown'].includes(e.key)?1:-1)})
}

function pageHit(ray){if(!reading||leaf||performance.now()<ignoreClickUntil)return;let d=models[traveller].userData;if(d.tabs){let h=ray.intersectObjects(d.tabs,true)[0];if(h){let g=h.object;while(g.userData.article===undefined)g=g.parent;let n=g.userData.article;if(n===remember[traveller]){if(traveller==="research")chapterPage=0;paintBook()}else turnBy(Math.sign(n-remember[traveller]),()=>{remember[traveller]=n;if(traveller==="research")chapterPage=0});return}}let hit=ray.intersectObject(d.sheet)[0];if(!hit)return;let x=hit.uv.x*d.canvas.width,y=(1-hit.uv.y)*d.canvas.height;hitAreas.find(b=>x>=b.x&&x<=b.x+b.w&&y>=b.y&&y<=b.y+b.h)?.action()}
function safe(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function album(i){remember.works=i;let w=projects[i];content.innerHTML='<div class="spread"><section class="projectcover c'+i+'">'+(w.img?'<img src="'+w.img+'" alt="'+w.title+'作品图">':'<strong>'+w.mark+'</strong>')+'<small>PORTFOLIO　/　0'+(i+1)+'</small></section><section class="folio"><small>'+w.type+'</small><h3>'+w.title+'</h3><p>'+w.desc+'</p><a target="_blank" rel="noopener" href="'+w.url+'">进入作品 ↗</a></section></div><nav class="projectpages">'+projects.map((v,j)=>'<button aria-pressed="'+(j===i)+'" onclick="album('+j+')">'+(j+1)+'</button>').join('')+'</nav>'}
function files(i){remember.research=i;let chapter=chapters[i];content.innerHTML='<div class="reader"><section class="document" tabindex="0"><small>罗语墨　/　西北大学新闻传播学院</small><h3>'+safe(i?chapter.name:paperTitle)+'</h3>'+chapter.blocks.map(x=>x.kind==='image'?'<img style="max-width:100%" src="'+x.src+'" alt="策划案原图">':x.kind==='h'?'<h4>'+safe(x.text)+'</h4>':'<p>'+safe(x.text)+'</p>').join('')+'</section><nav class="edge">'+chapters.map((x,j)=>'<button title="'+safe(x.name)+'" aria-label="'+safe(x.name)+'" aria-pressed="'+(i===j)+'" onclick="files('+j+')">'+safe(x.tab)+'</button>').join('')+'</nav></div>'}
function tagFace(){content.innerHTML='<small>PERSONAL CARD　/　XI’AN</small><h3>罗语墨 <i>Molly</i></h3><p>西北大学 · 新闻传播学院<br>网络与新媒体 · 智能传播方向</p><p>西安 · 交互作品与媒介研究</p><a href="https://github.com/hualala25" target="_blank" rel="noopener">@hualala25　↗</a>'}
let tasks={};try{tasks=JSON.parse(localStorage.getItem('carry-daily-v1')||'{}')||{}}catch{}
function persistTasks(){try{localStorage.setItem('carry-daily-v1',JSON.stringify(tasks))}catch{}}
function memo(){let list=tasks[dayKey]||[];content.innerHTML='<small>DAILY PLANNER</small><h3>每日待办</h3><input aria-label="待办日期" type="date" value="'+dayKey+'" onchange="if(this.value){dayKey=this.value;memo()}"><p>'+list.filter(x=>x.done).length+' / '+list.length+' 已完成</p><div>'+list.map((x,i)=>'<div class="task"><label><input type="checkbox" '+(x.done?'checked':'')+' onchange="tasks[dayKey]['+i+'].done=this.checked;persistTasks();memo()"> <span>'+safe(x.text)+'</span></label><button aria-label="删除待办" onclick="tasks[dayKey].splice('+i+',1);persistTasks();memo()">×</button></div>').join('')+'</div><form onsubmit="addTask(event)"><input name="entry" aria-label="新待办" placeholder="记下一件事…" maxlength="240" required><button>添加</button></form>'}
function addTask(e){e.preventDefault();let text=e.target.elements.entry.value.trim();if(text){(tasks[dayKey]||=[]).push({text,done:false});persistTasks();memo();content.querySelector('[name=entry]').focus()}}
let balloonRefs=null;
function talk(){
 content.innerHTML='<div class="balloon"><svg aria-hidden="true"><path></path></svg><h3 aria-live="polite">你好呀，欢迎来翻罗语墨的包！这里装着她的简历和作品。想认识她，就拿起翻盖手机；想看她做了什么，就翻开粉色作品本。也可以随手点一件好奇的物件，拿起来就有操作提示。</h3></div><div class="replies"><button onclick="leave()">开始探索</button></div>';
 balloonRefs={bubble:content.querySelector('.balloon'),path:content.querySelector('.balloon path')};placeBalloon()
}
function placeBalloon(){
 if(current!=='bear'||!panel.open||!balloonRefs)return;
 const {bubble,path}=balloonRefs,w=bubble.offsetWidth,h=bubble.offsetHeight;
 const r=view.getBoundingClientRect();let mx=r.left+r.width*.6,my=r.top+r.height*.45;
 if(models.bear&&camera){let p=models.bear.localToWorld(V(0,.127,.29)).project(camera);mx=r.left+(1+p.x)*r.width/2;my=r.top+(1-p.y)*r.height/2}
 const compact=innerWidth<760,clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
 let x=clamp(mx-w-(compact?24:72),12,innerWidth-w-12),y=clamp(my-h-(compact?48:36),12,innerHeight-panel.offsetHeight-12);
 panel.style.setProperty('--bx',x+'px');panel.style.setProperty('--by',y+'px');
 let tx=clamp(mx-x-6,10,innerWidth-x-6),ty=my-y-6;
 // Tail and balloon share a single outline, with no border at the join.
 let d='M '+(.52*w)+' 3 C '+(.81*w)+' -2 '+(w-3)+' '+(.15*h)+' '+(w-3)+' '+(.45*h)+' Q '+(w+1)+' '+(.62*h)+' '+(.94*w)+' '+(.72*h)+' Q '+(.94*w)+' '+(.81*h)+' '+tx+' '+ty+' Q '+(.88*w)+' '+(.93*h)+' '+(.80*w)+' '+(.88*h)+' C '+(.58*w)+' '+(h+10)+' '+(.17*w)+' '+(h+4)+' '+(.07*w)+' '+(.79*h)+' C '+(-.07*w)+' '+(.55*h)+' 2 '+(.18*h)+' '+(.17*w)+' '+(.09*h)+' Q '+(.29*w)+' 1 '+(.52*w)+' 3 Z';
 path.setAttribute('d',d)
}
let strokes=[];try{strokes=JSON.parse(localStorage.getItem('carry-ink')||'[]')}catch{}function saveInk(){try{localStorage.setItem('carry-ink',JSON.stringify(strokes))}catch{}}
let noteStack=null,noteFlight=null,placing=null;
let savedNotes=[];try{savedNotes=JSON.parse(localStorage.getItem('molly-pinned-v1')||'[]')}catch{}
function stashNotes(){try{localStorage.setItem('molly-pinned-v1',JSON.stringify(savedNotes))}catch{}}
function addStack(parent){
 noteStack=new THREE.Group();parent.add(noteStack);noteStack.userData.key='pen';
 noteStack.position.set(-.12,1.35,.786);noteStack.rotation.z=.045;
 for(let n=0;n<7;n++){let leaf=rounded(noteStack,.61,.71,.003,.011,mat(n%2?0xe4cf91:0xf3e1ac));leaf.position.set(n*.0008,n*.001,n*.006)}
 let strip=mesh(new THREE.PlaneGeometry(.60,.065),mat(0xe7cc89),noteStack);strip.position.set(0,.304,.057)
}
let writing=false,selectedPen=0,hand=null,penRest=null,activePointer=null,currentStroke=null,inkSurface=null,inkCanvas=null;
const tipLocal=new THREE.Vector3(0,-.777,0),inkPalette=['#273934','#ac4c5c','#466c96'];
function prepareInk(){
 inkCanvas=document.createElement('canvas');inkCanvas.width=760;inkCanvas.height=888;drawSticky(inkCanvas,strokes);
 let t=new THREE.CanvasTexture(inkCanvas);t.encoding=THREE.sRGBEncoding;t.anisotropy=renderer.capabilities.getMaxAnisotropy();
 inkSurface=new THREE.Mesh(new THREE.PlaneGeometry(.60,.70),new THREE.MeshBasicMaterial({map:t,toneMapped:false}));inkSurface.position.set(.004,.006,.059);noteStack.add(inkSurface);
}
function refreshInk(){drawSticky(inkCanvas,strokes);inkSurface.material.map.needsUpdate=true;document.getElementById('detach').disabled=!strokes.length}
function acquirePen(index){
 releasePen();selectedPen=index;hand=models.pen.children.find(o=>o.userData.number===index);penRest={p:hand.position.clone(),q:hand.quaternion.clone()};scene.attach(hand)
}
function releasePen(){if(!hand)return;models.pen.add(hand);hand.position.copy(penRest.p);hand.quaternion.copy(penRest.q);hand=null}
function locateNib(point,raised=false){
 if(!hand)return;hand.quaternion.setFromUnitVectors(V(0,1,0),V(.64,.47,.61).normalize());
 hand.position.copy(point).sub(tipLocal.clone().applyQuaternion(hand.quaternion));if(raised)hand.position.z+=.027;hand.updateMatrixWorld(true)
}
function writingCamera(){const center=inkSurface.getWorldPosition(V(0,0,0)),dist=Math.max(.98,.79/camera.aspect)/(2*Math.tan(camera.fov*Math.PI/360));target.copy(center);camera.position.copy(center).add(V(.07,-.07,dist))}
function stopNote(){noteFlight?.kill();noteFlight=null;if(activePointer!==null)saveInk();activePointer=null;currentStroke=null;writing=false;document.body.classList.remove('inking');releasePen();if(noteStack){noteStack.position.set(-.12,1.35,.786);noteStack.rotation.z=.045}}
function pickNote(){
 if(!noteStack){leave();return}if(!inkSurface)prepareInk();refreshInk();acquirePen(selectedPen);
 const lift=hand.position.clone();noteFlight=gsap.timeline({onComplete:()=>{writing=true;document.querySelector('#inkbar select').value=String(selectedPen);current='pen';document.body.classList.add('inking');noteStack.updateMatrixWorld(true);locateNib(inkSurface.localToWorld(V(.13,.15,0)),true)}})
 .to(hand.position,{y:lift.y+1.55,duration:.42})
 .to(noteStack.position,{y:2.61,duration:.42},0)
 .to(noteStack.position,{z:2.32,x:0,duration:.42})
 .to(hand.position,{x:.30,y:3.1,z:2.65,duration:.42},'<');
 if(motion)noteFlight.progress(1)
}
function bindInk(canvas){
 const ray=new THREE.Raycaster();
 function hit(e){let r=canvas.getBoundingClientRect();ray.setFromCamera({x:(e.clientX-r.left)/r.width*2-1,y:1-(e.clientY-r.top)/r.height*2},camera);return ray.intersectObject(inkSurface)[0]}
 function dab(h){
  locateNib(h.point);let pt=[1000*h.uv.x,500*(1-h.uv.y)];
  if(!currentStroke){currentStroke={color:inkPalette[selectedPen],pts:[]};strokes.push(currentStroke)}
  currentStroke.pts.push(pt);refreshInk()
 }
 canvas.addEventListener('pointerdown',e=>{if(!writing||activePointer!==null||e.button!==0)return;let h=hit(e);if(!h)return;e.preventDefault();activePointer=e.pointerId;canvas.setPointerCapture(activePointer);currentStroke=null;dab(h)});
 canvas.addEventListener('pointermove',e=>{if(!writing||(activePointer!==null&&activePointer!==e.pointerId))return;let h=hit(e);if(!h){currentStroke=null;return}if(activePointer===e.pointerId)dab(h);else locateNib(h.point,true)});
 const up=e=>{if(activePointer!==e.pointerId)return;activePointer=null;currentStroke=null;hand.position.z+=.027;saveInk()};canvas.addEventListener('pointerup',up);canvas.addEventListener('pointercancel',up)
}
function changePen(i){if(!writing)return;let tip=hand.localToWorld(tipLocal.clone());acquirePen(i);locateNib(tip)}
function exportSticky(){let a=document.createElement('a');a.download='Molly-便利贴.png';a.href=inkCanvas.toDataURL();a.click()}
function drawSticky(c,ink){let g=c.getContext('2d');g.fillStyle='#f3dfa3';g.fillRect(0,0,c.width,c.height);g.fillStyle='#e8d497';g.fillRect(0,0,c.width,32);g.fillStyle='rgba(106,121,104,.21)';for(let y=66;y<c.height;y+=32)for(let x=24;x<c.width;x+=32)g.fillRect(x,y,1.6,1.6);g.save();g.scale(c.width/1000,c.height/500);for(let s of ink){if(!s.pts.length)continue;g.strokeStyle=g.fillStyle=s.color;g.lineWidth=5;g.lineCap=g.lineJoin='round';g.beginPath();g.arc(...s.pts[0],2.5,0,2*Math.PI);g.fill();g.beginPath();s.pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()}g.restore()}
const pinnedMeshes=new Map(),pinRay=new THREE.Raycaster();
const noteObstacles=[];
function noteMesh(entry){
 let m=pinnedMeshes.get(entry.id);if(m)return m;
 const c=document.createElement('canvas');c.width=480;c.height=560;drawSticky(c,entry.ink);
 const tex=new THREE.CanvasTexture(c);tex.encoding=THREE.sRGBEncoding;
 m=new THREE.Mesh(new THREE.PlaneGeometry(.40,.46,10,10),new THREE.MeshStandardMaterial({map:tex,roughness:.97,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1}));
 m.castShadow=true;m.receiveShadow=true;m.userData.noteId=entry.id;bag.add(m);pinnedMeshes.set(entry.id,m);return m
}
function attachInk(entry,surface,point,normal){
 const m=noteMesh(entry);surface.add(m);m.position.set(0,0,0);const up=V(0,1,0);if(Math.abs(normal.y)>.94)up.set(0,0,-1);
 const right=up.clone().cross(normal).normalize(),vertical=normal.clone().cross(right).normalize();
 const uv=m.geometry.attributes.uv,pos=m.geometry.attributes.position,ray=new THREE.Raycaster();
 surface.updateWorldMatrix(true,false);
 const nearby=noteObstacles.filter(o=>o!==surface&&o.geometry.boundingSphere&&o.geometry.boundingSphere.center.clone().applyMatrix4(o.matrixWorld).distanceTo(point)<o.geometry.boundingSphere.radius*o.matrixWorld.getMaxScaleOnAxis()+.9);
 for(let i=0;i<uv.count;i++){
  const u=uv.getX(i),v=uv.getY(i),glueEnd=.80;
  const anchorV=Math.max(glueEnd,v);
  const p=point.clone().addScaledVector(right,(u-.5)*.40).addScaledVector(vertical,(anchorV-.5)*.46);
  ray.set(p.clone().addScaledVector(normal,.24),normal.clone().negate());ray.far=.49;
  const anchor=ray.intersectObject(surface)[0];if(anchor)p.copy(anchor.point);
  p.addScaledVector(normal,.004);
  if(v<glueEnd){
   const free=(glueEnd-v)/glueEnd;
   p.addScaledVector(vertical,-free*.46*glueEnd+.012*free**3);
   p.addScaledVector(normal,free*free*(.054+.045*u*u));
   // Only the glue strip follows the weave. Stop the loose paper at protruding fabric.
   ray.set(p.clone().addScaledVector(normal,.24),normal.clone().negate());
   const obstruction=ray.intersectObject(surface)[0];
   if(obstruction)p.addScaledVector(normal,Math.max(0,.244-obstruction.distance));
  }
  if(nearby.length){ray.set(p.clone().addScaledVector(normal,.55),normal.clone().negate());ray.far=.56;const cover=ray.intersectObjects(nearby,false)[0];if(cover)p.addScaledVector(normal,Math.max(0,.559-cover.distance))}
  surface.worldToLocal(p);pos.setXYZ(i,p.x,p.y,p.z)
 }
 pos.needsUpdate=true;m.geometry.computeVertexNormals();m.geometry.computeBoundingSphere();m.visible=true;
 entry.localAnchor=surface.worldToLocal(point.clone()).toArray();entry.localNormal=normal.clone().applyQuaternion(surface.getWorldQuaternion(new THREE.Quaternion()).invert()).toArray();entry.surface=surface.name;entry.point=bag.worldToLocal(point.clone()).toArray();entry.normal=normal.clone().applyQuaternion(bag.getWorldQuaternion(new THREE.Quaternion()).invert()).toArray()
}
let pinPreview=null,anchorCandidate=null;
function startPlacement(entry){
 endPlacement();placing=entry;document.body.classList.add('placing');
 pinPreview={id:'preview-'+entry.id,ink:entry.ink};let m=noteMesh(pinPreview);m.visible=false;
 let thumb=document.querySelector('#pinThumb');drawSticky(thumb,entry.ink);thumb.hidden=false;
 document.querySelector('#pinHint').textContent='点选包上任意露出的位置';document.querySelector('#pinConfirm').disabled=true;
}
function peelNote(){if(!strokes.length)return;leave();startPlacement({id:Date.now().toString(36),ink:strokes})}
function endPlacement(){
 if(pinPreview){let m=pinnedMeshes.get(pinPreview.id);m.removeFromParent();m.geometry.dispose();m.material.map.dispose();m.material.dispose();pinnedMeshes.delete(pinPreview.id);pinPreview=null}
 placing=null;anchorCandidate=null;document.body.classList.remove('placing')
}
function confirmPin(){
 if(!placing||!anchorCandidate)return;const {surface,point,normal}=anchorCandidate;
 attachInk(placing,surface,point,normal);if(!savedNotes.includes(placing)){savedNotes.push(placing);strokes=[];saveInk()}stashNotes();endPlacement()
}
// Match the handwritten angular 4 from the supplied screenshot once in the browser that owns it.
function removePhotographedNote(){
 const key='molly-removed-four-20261202';
 try{if(localStorage.getItem(key))return}catch{return}
 const template=[[[.42,0],[0,.57],[1,.51],[.55,.17]],[[.54,.29],[.48,1]]];
 function samples(lines){let out=[];for(const points of lines){for(let j=0;j<points.length;j++){let a=points[Math.max(0,j-1)],b=points[j],n=Math.max(1,Math.ceil(22*Math.hypot(b[0]-a[0],b[1]-a[1])));for(let t=1;t<=n;t++)out.push([a[0]+(b[0]-a[0])*t/n,a[1]+(b[1]-a[1])*t/n])}}return out}
 const ref=samples(template);
 function distance(a,b){return a.reduce((sum,p)=>sum+Math.sqrt(b.reduce((v,q)=>Math.min(v,(p[0]-q[0])**2+(p[1]-q[1])**2),Infinity)),0)/a.length}
 const matches=savedNotes.filter(entry=>{
  if(entry.surface&&entry.surface!=='bag-shell'&&entry.surface!=='base-facing')return false;
  if(entry.point&&entry.point[1]>.95)return false;
  const paths=entry.ink?.map(s=>s.pts).filter(p=>p?.length);if(!paths?.length)return false;
  const pts=paths.flat();let xmin=Infinity,xmax=-Infinity,ymin=Infinity,ymax=-Infinity;for(let [x,y] of pts){xmin=Math.min(xmin,x);xmax=Math.max(xmax,x);ymin=Math.min(ymin,y);ymax=Math.max(ymax,y)}
  if(xmax===xmin||ymax===ymin)return false;
  const normalized=samples(paths.map(path=>path.map(([x,y])=>[(x-xmin)/(xmax-xmin),(y-ymin)/(ymax-ymin)])));
  return distance(normalized,ref)<.105&&distance(ref,normalized)<.105
 });
 if(matches.length===1){savedNotes=savedNotes.filter(e=>e!==matches[0]);stashNotes()}
 try{localStorage.setItem(key,'1')}catch{}
}

function setupPins(){
 removePhotographedNote();
 if(!bag||!renderer)return;bag.updateMatrixWorld(true);
 bag.traverse(o=>{if(!o.isMesh)return;for(let a=o;a&&a!==bag;a=a.parent)if(a.userData.key)return;
 if(!o.name||bag.getObjectByName(o.name)!==o){let path=[];for(let a=o;a!==bag;a=a.parent)path.unshift(a.parent.children.indexOf(a));o.name='cloth-'+path.join('-')}
 o.userData.pinSurface=true;o.geometry.computeBoundingSphere();noteObstacles.push(o)});
 let migrated=false;savedNotes.forEach((entry,i)=>{
  let surface=bag.getObjectByName(entry.surface||'bag-shell');if(!surface)return;
  if(entry.localAnchor&&entry.localNormal){attachInk(entry,surface,surface.localToWorld(V(...entry.localAnchor)),V(...entry.localNormal).transformDirection(surface.matrixWorld));return}
  if(entry.point&&entry.normal){attachInk(entry,surface,bag.localToWorld(V(...entry.point)),V(...entry.normal).transformDirection(bag.matrixWorld));return}
  const x=-1.15+(i%5)*.51,y=.55+Math.floor(i/5)%3*.48;let ray=new THREE.Raycaster(V(x,y,-3),V(0,0,1));let h=ray.intersectObject(surface)[0];if(h){attachInk(entry,surface,h.point,V(0,0,-1));migrated=true}
 });if(migrated)stashNotes();
 const canvas=renderer.domElement;
 function hit(e){let b=canvas.getBoundingClientRect();pinRay.setFromCamera({x:(e.clientX-b.left)/b.width*2-1,y:1-(e.clientY-b.top)/b.height*2},camera);return pinRay.intersectObjects(bag.children,true).find(h=>{if(!h.object.isMesh)return false;for(let o=h.object;o;o=o.parent)if(!o.visible||(pinPreview&&o.userData.noteId===pinPreview.id)||(placing&&o.userData.noteId===placing.id))return false;return true})}
 bindPeel(canvas,hit);
 function previewAt(e){
  let h=hit(e);
  // A stitch or narrow piping may be the first hit above an otherwise valid fabric panel.
  if(h&&!h.object.userData.pinSurface){let fixed=true;for(let o=h.object;o;o=o.parent)if(o.userData.key||o.userData.noteId)fixed=false;
   if(fixed){let cloth=pinRay.intersectObjects(noteObstacles.filter(o=>o.userData.pinSurface),false).find(x=>x.distance>=h.distance-.001&&x.distance-h.distance<.11);if(cloth)h=cloth}}
  const m=pinnedMeshes.get(pinPreview.id),ok=!!h?.object.userData.pinSurface;
  m.visible=ok;anchorCandidate=null;
  if(ok){
   const n=h.face.normal.clone().applyMatrix3(new THREE.Matrix3().getNormalMatrix(h.object.matrixWorld)).normalize();if(n.dot(pinRay.ray.direction)>0)n.negate();
   attachInk(pinPreview,h.object,h.point,n);anchorCandidate={surface:h.object,point:h.point.clone(),normal:n}
  }
  document.querySelector('#pinConfirm').disabled=!ok;
  document.querySelector('#pinHint').textContent=ok?'已预览 · 可以贴牢':'点选包面、提手或内衬';
 }
 canvas.addEventListener('pointermove',e=>{if(placing&&e.pointerType!=='touch')previewAt(e)});
 canvas.addEventListener('click',e=>{if(!placing)return;e.stopImmediatePropagation();e.preventDefault();previewAt(e);
 if(anchorCandidate&&e.pointerType==='mouse')confirmPin()},true);
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&placing)endPlacement()})
}
function movePinned(id){const entry=savedNotes.find(n=>n.id===id);if(entry)startPlacement(entry)}
function removeSavedNote(entry){
 const m=pinnedMeshes.get(entry.id);if(m){m.removeFromParent();m.geometry.dispose();m.material.map.dispose();m.material.dispose();pinnedMeshes.delete(entry.id)}
 savedNotes=savedNotes.filter(n=>n!==entry);stashNotes();if(placing===entry)endPlacement()
}
function deletePinned(){if(placing&&savedNotes.includes(placing))removeSavedNote(placing)}
function noteList(){
 endPlacement();const dlg=document.getElementById('noteList'),list=dlg.querySelector('section');list.replaceChildren();
 if(!savedNotes.length)list.textContent='包上还没有便签。';
 savedNotes.forEach((entry,i)=>{let row=document.createElement('div'),c=document.createElement('canvas'),label=document.createElement('span'),del=document.createElement('button');c.width=144;c.height=168;drawSticky(c,entry.ink);label.textContent='便签 '+(i+1);del.textContent='长按撕掉';let hold;const cancel=()=>{clearTimeout(hold);del.classList.remove('peeling')};del.onpointerdown=e=>{if(e.button!==0)return;cancel();del.setPointerCapture(e.pointerId);del.classList.add('peeling');hold=setTimeout(()=>{removeSavedNote(entry);noteList()},1130)};del.onpointerup=del.onpointercancel=del.onlostpointercapture=cancel;del.onkeydown=e=>{if(!e.repeat&&['Enter',' '].includes(e.key)){e.preventDefault();cancel();del.classList.add('peeling');hold=setTimeout(()=>{removeSavedNote(entry);noteList()},1130)}};del.onkeyup=del.onblur=cancel;row.append(c,label,del);list.append(row)});
 if(!dlg.open)dlg.showModal()
}
function bindPeel(canvas,hit){
 let press=null,eatClick=false;
 function finish(commit){
  const p=press;if(!p)return;press=null;clearTimeout(p.timer);p.anim?.kill();
  if(commit)removeSavedNote(p.entry);
  else if(p.old){let a=p.mesh.geometry.attributes.position;a.array.set(p.old);a.needsUpdate=true;p.mesh.geometry.computeVertexNormals();p.mesh.geometry.computeBoundingSphere()}
  if(canvas.hasPointerCapture?.(p.id))canvas.releasePointerCapture(p.id)
 }
 function curl(p,t){
  const g=p.mesh.geometry,a=g.attributes.position,uv=g.attributes.uv;
  const n=V(...p.entry.normal).normalize(),right=V(0,1,0).cross(n);if(right.lengthSq()<.01)right.set(1,0,0);right.normalize();
  const up=n.clone().cross(right).normalize();
  for(let i=0;i<a.count;i++){
   const side=p.left?1-uv.getX(i):uv.getX(i),v=uv.getY(i);
   const lift=Math.max(0,(1.32*t-.84*v-.28*(1-side)))*t;
   const q=V(p.old[i*3],p.old[i*3+1],p.old[i*3+2]).addScaledVector(n,.32*lift).addScaledVector(up,.23*lift*lift).addScaledVector(right,(p.left?1:-1)*.08*lift);
   a.setXYZ(i,q.x,q.y,q.z)
  }
  a.needsUpdate=true;g.computeVertexNormals();g.computeBoundingSphere()
 }
 canvas.addEventListener('pointerdown',e=>{
  eatClick=false;if(!canOrbit()||!e.isPrimary||e.button!==0||press)return;
  let h=hit(e);
  // Give the visible paper edge a small finger-sized margin.
  if(!h?.object.userData.noteId){
   const radius=e.pointerType==='touch'?9:4;
   for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){
    const near=hit({clientX:e.clientX+radius*dx,clientY:e.clientY+radius*dy});
    if(near?.object.userData.noteId){h=near;break}
   }
  }
  const entry=savedNotes.find(n=>n.id===h?.object.userData.noteId);if(!entry)return;
  eatClick=true;
  e.stopImmediatePropagation();canvas.setPointerCapture(e.pointerId);
  const p=press={entry,mesh:h.object,id:e.pointerId,x:e.clientX,y:e.clientY,left:h.uv.x<.5};
  p.timer=setTimeout(()=>{if(press!==p)return;eatClick=true;p.old=p.mesh.geometry.attributes.position.array.slice();let progress={t:0};
   p.anim=gsap.to(progress,{t:1,duration:.35,ease:'power1.out',onUpdate:()=>curl(p,progress.t),onComplete:()=>finish(true)})
  },240)
 },true);
 canvas.addEventListener('pointermove',e=>{if(!press||press.id!==e.pointerId)return;e.stopImmediatePropagation();
  if(!press.old&&Math.hypot(e.clientX-press.x,e.clientY-press.y)>18){eatClick=true;finish(false)}
 },true);
 for(const evt of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(evt,e=>{if(press?.id===e.pointerId){e.stopImmediatePropagation();finish(evt==='pointerup'&&!!press.old)}},true);
 canvas.addEventListener('contextmenu',e=>{if(press)e.preventDefault()});
 canvas.addEventListener('click',e=>{if(eatClick){eatClick=false;e.stopImmediatePropagation();e.preventDefault()}},true);
 window.addEventListener?.('blur',()=>finish(false))
}

function pad(){content.innerHTML='<div class="opts"><select id="ink" aria-label="墨水颜色"><option value="#283632">墨黑</option><option value="#b54f41">珊瑚红</option><option value="#476a9b">靛蓝</option></select><button onclick="strokes.pop();saveInk();paint()">撤销</button><button onclick="strokes=[];saveInk();paint()">清空</button></div><canvas id="sheet" class="paper" aria-label="写字区"></canvas><div class="opts"><button onclick="downloadInk()">保存图片 ↓</button><button onclick="peelNote()">撕下并贴到桌面 ↗</button></div>';let c=document.querySelector('#sheet');c.width=1000;c.height=850;paint();let active=null;function pt(e){let r=c.getBoundingClientRect();return [(e.clientX-r.left)/r.width*1000,(e.clientY-r.top)/r.height*500]}c.onpointerdown=e=>{if(active!==null)return;active=e.pointerId;c.setPointerCapture(active);strokes.push({color:document.querySelector('#ink').value,pts:[pt(e)]});paint()};c.onpointermove=e=>{if(active===e.pointerId){strokes.at(-1).pts.push(pt(e));paint()}};c.onpointerup=c.onpointercancel=()=>{active=null;saveInk()}}
function paint(){drawSticky(document.querySelector('#sheet'),strokes);const tear=content.querySelector('button[onclick="peelNote()"]');if(tear)tear.disabled=!strokes.length}
function downloadInk(){let a=document.createElement('a');a.download='随手便笺.png';a.href=document.querySelector('#sheet').toDataURL();a.click()}
let handset,hinge,lcd,strap,phoneAnim,phonePhase='stored',phoneMenu='首页',choice=0,phoneTrail=[],bookReturn=false,openingBook=false,swipeY=null,ignoreTap=false;
const resumeSections={
 '首页':{text:'罗语墨 Molly\n西北大学 · 新闻传播学院',rows:['关于我','教育背景','获奖经历','联系我']},
 '关于我':{text:'我关注新闻如何被阅读，也喜欢设计交互网页。目前正在自学三维建模。',rows:[]},
 '教育背景':{text:'西北大学新闻传播学院\n网络与新媒体专业在读',rows:[]},
 '获奖经历':{text:'数字编辑大赛一等奖',rows:[]},
 '联系我':{text:'罗语墨 Molly\n2922176029@qq.com',rows:[]}
};
function phonePlane(parent,w,h,x,y,z){const c=document.createElement('canvas');c.width=720;c.height=680;const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=renderer.capabilities.getMaxAnisotropy();const o=mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t,toneMapped:false}),parent);o.position.set(x,y,z);o.userData.canvas=c;o.castShadow=false;return o}
function makePhone(){
 handset=object('phone',-1.99,1.42,.05);handset.rotation.y=-Math.PI/2;
 const pouch=new THREE.Group();bag.add(pouch);pouch.position.copy(handset.position);pouch.rotation.y=handset.rotation.y;
 const weave=fabric('#b8c8ab'),edge=fabric('#e4d6bd');
 const sleeve=(u,v)=>{let t=u*2*Math.PI;return V(.365*Math.sign(Math.cos(t))*Math.abs(Math.cos(t))**.42,-.49+v*(.61-.05*Math.max(0,Math.sin(t))),.11+.17*Math.sign(Math.sin(t))*Math.abs(Math.sin(t))**.46)};
 // Carry the back half of the pocket into the curved side wall along its full height.
 const gusset=surface(pouch,(u,v)=>{
  const atSleeve=sleeve(.5+.5*u,v);
  const reach=Math.max(0,-Math.sin(Math.PI*(1+u)));
  atSleeve.z-=.16*reach;
  return atSleeve
 },weave,48,15);gusset.name='side-pocket-fold';
 const sidePocket=surface(pouch,sleeve,weave,80,15);sidePocket.name='phone-pocket-cloth';sidePocket.userData.pinSurface=true;tube(pouch,Array.from({length:65},(_,i)=>sleeve(i/64,1)),.023,edge);surface(pouch,(u,v)=>V(0,-.495,.11).lerp(sleeve(u,0),v),weave,80,10).name='closed-phone-base';
 const pink=new THREE.MeshPhysicalMaterial({color:0xe8b4bf,roughness:.39,clearcoat:.42,clearcoatRoughness:.24}),ivory=mat(0xf4e8d8),silver=mat(0xb9aaa9,{metalness:.55,roughness:.35});
 rounded(handset,.63,.92,.08,.085,pink);rounded(handset,.60,.88,.025,.07,ivory).position.z=.08;
 hinge=new THREE.Group();handset.add(hinge);hinge.position.set(0,.455,.14);hinge.rotation.x=Math.PI;
 const cap=rounded(hinge,.63,.91,.063,.08,pink);cap.position.set(0,.462,-.079);
 const frame=rounded(hinge,.59,.87,.016,.068,ivory);frame.position.set(0,.46,-.013);
 // Molded lid seam and recessed display surround.
 const seam=rounded(hinge,.616,.891,.011,.079,mat(0x9b7986,{roughness:.55}));
 seam.position.set(0,.461,-.023);
 const rim=rounded(hinge,.532,.661,.01,.036,silver);
 rim.position.set(0,.465,.012);
 const bezel=rounded(hinge,.515,.644,.009,.028,mat(0x342e36,{roughness:.34}));
 bezel.position.set(0,.465,.025);
 lcd=phonePlane(hinge,.475,.606,0,.465,.05);
 lcd.userData.control='screen';lcd.material.color.setScalar(.16);
 const glass=mesh(new THREE.PlaneGeometry(.493,.625),new THREE.MeshPhysicalMaterial({
  color:0xdddfe5,transparent:true,opacity:.045,roughness:.16,metalness:.12,clearcoat:1,depthWrite:false
 }),hinge);
 glass.position.set(0,.465,.052);glass.raycast=()=>{};
 const speaker=rounded(hinge,.16,.009,.001,.004,silver);speaker.position.set(0,.828,.022);
 // Raised lettering on the outward-facing enamel lid.
 const badge=new THREE.Group();hinge.add(badge);badge.position.set(0,.22,-.097);badge.rotation.x=Math.PI;
 const nickel=mat(0xc1a78b,{metalness:.62,roughness:.21});
 const letters=[
 [[-.204,-.035],[-.20,.039],[-.174,-.005],[-.145,.039],[-.141,-.035]],
 [[-.081,-.013],[-.088,.002],[-.108,.005],[-.121,-.009],[-.119,-.028],[-.103,-.035],[-.085,-.029],[-.081,-.013]],
 [[-.061,.042],[-.061,-.022],[-.055,-.032],[-.044,-.032]],
 [[-.021,.042],[-.021,-.022],[-.015,-.032],[-.004,-.032]],
 [[.011,.005],[.031,-.031],[.055,.006]],[[.031,-.031],[.021,-.052],[.006,-.060]]];
 badge.position.x=.075;
 for(const stroke of letters)tube(badge,stroke.map(([x,y])=>V(x,y,0)),.006,nickel);
 const alloy=mat(0xbab0b5,{roughness:.28,metalness:.62}),shadow=mat(0x655760);
 for(const [x,width] of [[-.233,.147],[0,.296],[.233,.147]]){
  const barrel=mesh(new THREE.CylinderGeometry(.060,.060,width,40),alloy,handset);barrel.rotation.z=Math.PI/2;barrel.position.set(x,.455,.14)
 }
 for(const x of [-.306,.306]){const pin=mesh(new THREE.CylinderGeometry(.035,.035,.009,32),shadow,handset);pin.rotation.z=Math.PI/2;pin.position.set(x,.455,.14)}
 for(let n=-3;n<=3;n++)ball(hinge,n*.018,.828,.040,.0045,.005,.003,shadow);
 for(const x of [-.25,.25])ball(hinge,x,.08,.026,.019,.014,.009,mat(0xcebec3));
 const lens=mesh(new THREE.CylinderGeometry(.046,.046,.014,32),alloy,hinge);lens.rotation.x=Math.PI/2;lens.position.set(-.18,.68,-.102);
 ball(hinge,-.18,.68,-.114,.033,.033,.008,mat(0x38404d,{roughness:.18}));ball(hinge,-.189,.688,-.121,.007,.007,.002,mat(0xc4dfea));
 const grille=rounded(handset,.17,.043,.003,.012,mat(0x554e54));grille.position.set(0,-.285,-.017);
 for(let j=0;j<5;j++){let rib=rounded(handset,.007,.039,.002,.002,silver);rib.position.set(-.061+j*.030,-.285,-.033)}
 const socket=rounded(handset,.096,.025,.003,.008,shadow);socket.rotation.x=Math.PI/2;socket.position.set(.14,-.473,.047);
 const sideKey=rounded(handset,.022,.12,.025,.009,alloy);sideKey.position.set(.318,.04,.034);
 for(const [key,txt,x,y,w] of [['up','▲',0,.28,.15],['down','▼',0,.09,.15],['ok','OK',0,.185,.15],['back','↩',.18,.292,.12],['left','◀',-.18,.185,.12],['right','▶',.18,.185,.12]]){
  let b=rounded(handset,w,.069,.015,.018,mat(key==='ok'?0xd8bcd1:0xe5d8df));b.position.set(x,y,.131);b.userData.control=key;
  if(key==='ok') print(b,'OK',w*.82,.051,0,0,.033,'#d8bcd1','#463a4f');
  else {
   const outline=new THREE.Shape();
   const points=key==='back'?[[-.027,0],[-.005,.021],[-.005,.009],[.014,.009],[.014,.022],[.025,.022],[.025,-.003],[-.005,-.003],[-.005,-.016]]:[[0,.015],[-.018,-.012],[.018,-.012]];
   points.forEach(([x,y],i)=>i?outline.lineTo(x,y):outline.moveTo(x,y));outline.closePath();
   const marking=mesh(new THREE.ShapeGeometry(outline),new THREE.MeshBasicMaterial({color:0x493c46,side:THREE.DoubleSide}),b);
   marking.position.z=.032;marking.rotation.z=({left:Math.PI/2,right:-Math.PI/2,down:Math.PI})[key]||0;
  }
  b.children.at(-1).userData.control=key
 }
 for(let j=0;j<4;j++)for(let i=0;i<3;i++){let b=rounded(handset,.139,.061,.012,.018,ivory);b.position.set((i-1)*.177,-.002-j*.10,.132);print(b,'123456789*0#'[j*3+i],.063,.040,0,0,.03,'#f4e8d8','#655b67')}
 strap=new THREE.Group();handset.add(strap);strap.position.set(-.29,-.10,.09);tube(strap,[V(0,0,0),V(-.044,-.09,.015),V(-.047,-.27,.025),V(-.033,-.31,.028),V(-.016,-.17,.018),V(0,0,0)],.009,mat(0xb18c9c));
 paintPhone()
}
function phonePage(){return resumeSections[phoneMenu]||{text:projects[phoneMenu]?.desc||'',rows:['翻开作品本']}}
let mode='待机',appIndex=0,lastLCD=0,camAngle=.35,albumIndex=0,shotTime=0,photoRoll=[],albumImages=new Map(),preview=null,viewfinder=null;
try{photoRoll=JSON.parse(localStorage.getItem('molly-photos')||'[]').slice(-8)}catch{}
const apps=['简历','相机','相册','贪吃蛇'],appIcons=['▤','◉','▧','◆'];
let snake,heading,queued,apple,game,score,nextStep;
function newGame(){snake=[[7,5],[6,5],[5,5]];heading=queued=[1,0];apple=[12,5];score=0;game='等待';nextStep=0}
function steer(x,y){if(game!=='进行')return;if(x!==-heading[0]||y!==-heading[1])queued=[x,y]}
function stepSnake(){
 heading=queued;let x=snake[0][0]+heading[0],y=snake[0][1]+heading[1],eat=x===apple[0]&&y===apple[1];
 if(x<0||x>=18||y<0||y>=12||snake.slice(0,eat?snake.length:-1).some(p=>p[0]===x&&p[1]===y)){game='结束';return}
 snake.unshift([x,y]);if(!eat){snake.pop();return}score++;let free=[];for(let j=0;j<12;j++)for(let i=0;i<18;i++)if(!snake.some(p=>p[0]===i&&p[1]===j))free.push([i,j]);if(!free.length){game='通关';return}apple=free[Math.floor(Math.random()*free.length)]
}
function gameKey(key){if(key==='ok'){if(game==='结束'||game==='通关')newGame();game=game==='进行'?'暂停':'进行';nextStep=performance.now()+200;return}let d={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]}[key];if(d)steer(...d)}
let cameraDesk;
function showCameraDesk(){
 if(!cameraDesk){
  cameraDesk=new THREE.Group();scene.add(cameraDesk);
  const cloth=mat(0xd2dfcb,{bumpMap:grain('cloth'),bumpScale:.0016});
  const slab=mesh(new THREE.BoxGeometry(10,.13,6.8),cloth,cameraDesk);slab.position.y=-.12;
  const binding=mat(0xb6c5ae);
  for(const z of [-3.27,3.27]){let hem=mesh(new THREE.BoxGeometry(9.76,.003,.022),binding,cameraDesk);hem.position.set(0,-.052,z)}
  for(const x of [-4.87,4.87]){let hem=mesh(new THREE.BoxGeometry(.022,.003,6.54),binding,cameraDesk);hem.position.set(x,-.052,0)}
  const swatch=new THREE.Group();cameraDesk.add(swatch);swatch.position.set(-3.36,-.045,1.35);swatch.rotation.y=.21;for(let i=0;i<3;i++){let sample=mesh(new THREE.BoxGeometry(.84,.016,.54),mat([0xc0acbe,0xc6b393,0xd9b9b4][i],{bumpMap:grain('cloth'),bumpScale:.002}),swatch);sample.position.set(i*.06,i*.018,0);sample.rotation.y=-i*.12}
 }
 cameraDesk.visible=true
}
let lastStepYaw=.35,bodyLead=0;

let heldPose=null;
function restoreHeldPhone(){
 if(cameraDesk)cameraDesk.visible=false;if(!heldPose)return;
 handset.position.copy(heldPose.position);handset.quaternion.copy(heldPose.rotation);heldPose=null
}
function aimHandset(){
 if(!heldPose){heldPose={position:handset.position.clone(),rotation:handset.quaternion.clone()};lastStepYaw=camAngle;bodyLead=0}
 showCameraDesk();const change=camAngle-lastStepYaw;lastStepYaw=camAngle;bodyLead=THREE.MathUtils.clamp(bodyLead+change,-.30,.30);
 const center=V(camPanX*Math.cos(camAngle),1.8+camPanY,-camPanX*Math.sin(camAngle));
 const r=camRange*Math.cos(camPitch),eye=center.clone().add(V(r*Math.sin(camAngle),camRange*Math.sin(camPitch),r*Math.cos(camAngle)));
 eye.y=Math.max(1.35,eye.y);
 const sight=center.clone().add(V(Math.cos(camAngle),0,-Math.sin(camAngle)).multiplyScalar(camRange*bodyLead*.73));
 const facing=new THREE.Matrix4().lookAt(eye,sight,V(0,1,0));
 handset.quaternion.setFromRotationMatrix(facing).multiply(hinge.quaternion.clone().invert());
 const lensOffset=V(-.189,.688,-.121).applyQuaternion(hinge.quaternion).add(hinge.position).applyQuaternion(handset.quaternion);
 handset.position.copy(eye).sub(lensOffset);handset.updateWorldMatrix(true,true)
}
function followShootingPhone(){
 aimHandset();
 const rotation=hinge.getWorldQuaternion(new THREE.Quaternion());
 const offset=v=>v.applyQuaternion(rotation);
 const lens=hinge.localToWorld(V(-.189,.688,-.121));
 camera.position.copy(lens).add(offset(V(-.60,.31,2.65)));
 target.copy(lens).add(offset(V(-.61,-.22,-1.70)))
}
function frameCamera(){
 if(!preview){preview=document.createElement('canvas');preview.width=480;preview.height=360;viewfinder=new THREE.PerspectiveCamera(38,4/3,.1,50)}
 viewfinder.aspect=renderer.domElement.width/renderer.domElement.height||4/3;viewfinder.updateProjectionMatrix();aimHandset();hinge.localToWorld(viewfinder.position.set(-.189,.688,-.121));hinge.getWorldQuaternion(viewfinder.quaternion);viewfinder.updateMatrixWorld(true);let bg=scene.background,vis=handset.visible;
 try{handset.visible=false;scene.background=new THREE.Color(0xdbe8dd);renderer.render(scene,viewfinder);let c=renderer.domElement,ctx=preview.getContext('2d'),w=Math.min(c.width,c.height*4/3),h=w*3/4;ctx.drawImage(c,(c.width-w)/2,(c.height-h)/2,w,h,0,0,480,360)}finally{scene.background=bg;handset.visible=vis}
}
function shutter(){frameCamera();photoRoll.push(preview.toDataURL('image/jpeg',.82));if(photoRoll.length>8)albumImages.delete(photoRoll.shift());albumIndex=photoRoll.length-1;try{localStorage.setItem('molly-photos',JSON.stringify(photoRoll))}catch{}shotTime=performance.now()}
function operate(key){
 if(phonePhase!=='open')return;
 if(key==='close'){returnPhone();return}
 if(mode==='简历'){if(key==='back'&&!phoneTrail.length){mode='菜单';paintPhone()}else phoneControl(key);return}
 if(key==='back'){if(mode==='相机')restoreHeldPhone();mode=mode==='菜单'?'待机':mode==='待机'?'待机':'菜单';paintPhone();return}
 if(mode==='待机'){mode='菜单'}
 else if(mode==='菜单'){if(key==='ok'){mode=apps[appIndex];if(mode==='贪吃蛇')newGame();if(mode==='相册')albumIndex=Math.max(0,photoRoll.length-1)}else appIndex=(appIndex+({up:-2,down:2,left:-1,right:1}[key]||0)+4)%4}
 else if(mode==='相机'){if(key==='ok')shutter();else if(key==='left'||key==='right')camAngle+=key==='left'?-.20:.20;else camPitch=Math.max(-.12,Math.min(1.48,camPitch+(key==='up'?.13:-.13)));lastLCD=-Infinity}
 else if(mode==='相册'&&photoRoll.length)albumIndex=(albumIndex+(key==='left'||key==='up'?-1:1)+photoRoll.length)%photoRoll.length;
 else if(mode==='贪吃蛇')gameKey(key);paintPhone()
}
function appPaint(){
 if(mode==='简历')return false;
 let g=lcd.userData.canvas.getContext('2d');g.fillStyle='#e7ede3';g.fillRect(0,0,720,680);
 function txt(t,x,y,size=38,color='#314842'){g.fillStyle=color;g.font='500 '+size+'px sans-serif';g.fillText(t,x,y)}
 let time=new Date().toLocaleTimeString('zh-CN',{hour:'2-digit',minute:'2-digit',hour12:false});
 g.fillStyle='#07121b';g.fillRect(0,0,720,64);txt('▂▄▆  Molly',24,46,32,'#fff9e8');txt(mode==='待机'?'▰':time+'   ▰',mode==='待机'?642:515,46,32,'#fff');
 let soft='菜单';
 if(mode==='待机'){
  const night=g.createLinearGradient(0,55,490,610);
  night.addColorStop(0,'#030a10');night.addColorStop(.56,'#093043');night.addColorStop(1,'#020910');
  g.fillStyle=night;g.fillRect(0,64,720,546);
  for(const [x,y,r,color] of [[540,350,95,'#075060'],[440,444,87,'#137587'],[590,470,48,'#20978e'],[336,520,63,'#094957'],[460,543,42,'#168c85'],[235,449,51,'#105660'],[618,260,55,'#103d46']]){
   g.fillStyle=color;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill();
  }
  g.save();g.textAlign='center';txt(time,360,257,110,'#fff');
  txt(new Date().toLocaleDateString('zh-CN',{month:'long',day:'numeric',weekday:'long'}),360,321,36,'#edf8fa');g.restore();
 }
 if(mode==='菜单'){apps.forEach((v,i)=>{let x=26+(i%2)*346,y=96+Math.floor(i/2)*245;g.fillStyle=i===appIndex?'#106378':'#203440';g.fillRect(x,y,320,214);txt(appIcons[i],x+121,y+96,76,'#caeff5');txt(v,x+32,y+175,46,'#fff')});soft='选择'}
 if(mode==='相机'){if(preview)g.drawImage(preview,0,80,720,510);txt(performance.now()-shotTime<750?'已拍摄':'拖动取景 · 滚轮 / 双指缩放',26,135,32,'#412d36');soft='拍照'}
 if(mode==='相册'){let src=photoRoll[albumIndex];if(src){if(!albumImages.has(src)){let img=new Image();albumImages.set(src,img);img.onload=()=>{if(mode==='相册')paintPhone()};img.src=src}let img=albumImages.get(src);if(img.naturalWidth)g.drawImage(img,0,95,720,490);txt((albumIndex+1)+' / '+photoRoll.length,30,138,35)}else txt('相册还是空的',65,330,56);soft='下一张'}
 if(mode==='贪吃蛇'){txt('贪吃蛇　'+score+' 分',30,116,34);g.fillStyle='#b5c5a0';g.fillRect(50,135,620,420);const cell=34;g.fillStyle='#354d3d';snake.forEach(([x,y])=>g.fillRect(54+x*cell,140+y*cell,cell-3,cell-3));if(apple){g.fillStyle='#984b48';g.fillRect(60+apple[0]*cell,146+apple[1]*cell,21,21)}soft=game==='进行'?'暂停':game==='暂停'?'继续':game==='等待'?'开始':'重新开始';txt(game==='结束'?'游戏结束':game==='通关'?'通关': 'WASD / 方向键 / 滑动',40,594,30)}
 g.fillStyle='#08151d';g.fillRect(0,610,720,70);txt(soft,28,659,36,'#fff8e9');txt('返回',588,659,36,'#fff8e9');lcd.material.map.needsUpdate=true;return true
}
function phoneTick(now){if(focus!=='phone'||phonePhase!=='open')return;if(mode==='贪吃蛇'&&game==='进行'&&now>=nextStep){stepSnake();nextStep=now+Math.max(95,220-score*5);paintPhone()}if(mode==='相机'&&now-lastLCD>150){frameCamera();paintPhone();lastLCD=now}if(mode==='待机'&&now-lastLCD>1000){paintPhone();lastLCD=now}}
function tapApp(uv){let x=uv.x*720,y=(1-uv.y)*680;if(y>610){operate(x>510?'back':'ok');return}if(mode==='菜单'&&y>=96&&y<560){appIndex=(y>330?2:0)+(x>360?1:0);operate('ok')}else if(mode==='相机')operate(x<130?'left':x>590?'right':'ok');else if(mode==='相册')operate(x<360?'left':'right');else if(mode==='贪吃蛇'&&game==='进行'){let dx=x-360,dy=y-345;operate(Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up'))}else operate('ok')}

let camPitch=.20,camRange=6.8,camPanX=0,camPanY=0;
function bindViewfinder(canvas){
 const pointers=new Map();let moved=false,blockClick=false;
 const active=()=>focus==='phone'&&phonePhase==='open'&&mode==='相机';
 const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
 function zoom(ratio){camRange=clamp(camRange*ratio,2.4,12);lastLCD=-Infinity}
 canvas.addEventListener('pointerdown',e=>{
  blockClick=false;if(!active()||e.button!==0)return;
  if(!pointers.size)moved=false;pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});canvas.setPointerCapture(e.pointerId);
  e.stopImmediatePropagation()
 },true);
 canvas.addEventListener('pointermove',e=>{
  const p=pointers.get(e.pointerId);if(!p||!active())return;
  const dx=e.clientX-p.x,dy=e.clientY-p.y;if(!moved&&Math.hypot(dx,dy)<5)return;
  moved=true;const r=canvas.getBoundingClientRect(),other=[...pointers.entries()].find(([id])=>id!==e.pointerId)?.[1];
  if(other){const a=Math.hypot(p.x-other.x,p.y-other.y),b=Math.hypot(e.clientX-other.x,e.clientY-other.y);if(a>4&&b>4)zoom(a/b)}
  if(other||e.shiftKey){camPanX=clamp(camPanX-dx*camRange/r.width*(other?.5:1),-3,3);camPanY=clamp(camPanY+dy*camRange/r.height*(other?.5:1),-1.6,2)}
  else{camAngle-=dx*2*Math.PI/Math.max(400,r.width*1.65);camPitch=clamp(camPitch+dy*3/r.height,-.12,1.48)}
  p.x=e.clientX;p.y=e.clientY;lastLCD=-Infinity;e.preventDefault();e.stopImmediatePropagation()
 },true);
 function end(e){if(!pointers.delete(e.pointerId))return;blockClick=moved;swipeY=null;e.stopImmediatePropagation()}
 for(const type of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(type,end,true);
 canvas.addEventListener('click',e=>{if(blockClick){blockClick=false;e.preventDefault();e.stopImmediatePropagation()}},true);
 canvas.addEventListener('wheel',e=>{if(active()){e.preventDefault();zoom(Math.exp(clamp(e.deltaY,-150,150)*.0015))}},{passive:false})
}

function paintPhone(){if(appPaint())return;
 const c=lcd.userData.canvas,g=c.getContext('2d'),p=phonePage();g.fillStyle='#eeeade';g.fillRect(0,0,720,680);
 g.fillStyle='#68465b';g.fillRect(0,0,720,88);g.fillStyle='#fff5e7';g.font='bold 44px sans-serif';g.fillText(phoneMenu==='首页'?'Molly · 个人简历':(projects[phoneMenu]?.title||phoneMenu),26,60,670);
 let y=117;g.fillStyle='#433646';g.font='52px sans-serif';let line='';
 for(let ch of p.text+'\n'){if(ch==='\n'||g.measureText(line+ch).width>660){g.fillText(line,28,y+33);y+=64;line='';if(ch==='\n')continue}line+=ch}
 const rowH=Math.min(82,Math.floor((664-y)/Math.max(1,p.rows.length)));lcd.userData.rows=[];
 p.rows.forEach((r,i)=>{let top=y+i*rowH;g.fillStyle=choice===i?'#dec7d7':'#e5e3d8';g.fillRect(18,top,684,rowH-4);g.fillStyle='#413744';g.font='51px sans-serif';g.fillText(r,40,top+rowH*.65,625);lcd.userData.rows.push([top,top+rowH])});lcd.material.map.needsUpdate=true
}
function phoneEnter(){
 let r=phonePage().rows[choice];if(!r)return;
 if(r==='翻开作品本'||r==='翻开论文'){bookReturn=true;openingBook=true;if(r==='翻开作品本')remember.works=Number(phoneMenu);else{remember.research=0;chapterPage=0}handset.position.set(-2.7,.39,2.1);handset.rotation.set(-1.38,0,-.18);choose(r==='翻开论文'?'research':'works');openingBook=false;return}
 if(r.includes('↗')){window.open(r.includes('GitHub')?'https://github.com/hualala25':'https://hualala25.github.io/','_blank','noopener');return}
 phoneTrail.push([phoneMenu,choice]);const i=projects.findIndex(p=>p.title===r);phoneMenu=i>=0?String(i):r;choice=0;paintPhone()
}
function phoneControl(key){if(phonePhase!=='open')return;if(key==='close'){returnPhone();return}if(key==='back'){if(!phoneTrail.length){returnPhone();return}[phoneMenu,choice]=phoneTrail.pop()}else if(key==='ok'){phoneEnter();return}else{const n=phonePage().rows.length;if(n)choice=(choice+(key==='down'?1:-1)+n)%n}paintPhone()}
function phoneTimeline(end){phoneAnim?.kill();return phoneAnim=gsap.timeline({defaults:{ease:'power2.inOut'},onComplete:end})}
function runPhone(){if(motion)phoneAnim.progress(1)}
function takePhone(){mode='待机';phoneMenu='首页';choice=0;phoneTrail=[];paintPhone();phonePhase='lifting';current='phone';document.body.classList.add('phoneview');phoneTimeline(()=>{phonePhase='closed';unfoldPhone()}).to(handset.position,{y:2.58,duration:.43}).to(handset.position,{x:0,y:2.32,z:3,duration:.53}).to(handset.rotation,{y:0,z:-.035,duration:.5},'<').to(strap.rotation,{z:-.27,duration:.21},'<').to(strap.rotation,{z:0,duration:.32});runPhone()}
function unfoldPhone(){if(phonePhase!=='closed')return;phonePhase='opening';phoneTimeline(()=>{phonePhase='open';paintPhone()}).to(hinge.rotation,{x:.46,duration:.57}).to(lcd.material.color,{r:1,g:1,b:1,duration:.24},'-=.3');runPhone()}
function stowPhone(){restoreHeldPhone();phoneAnim?.kill();phonePhase='stored';bookReturn=false;document.body.classList.remove('phoneview');if(handset){lcd.material.color.setScalar(.16);handset.position.copy(home.phone);handset.rotation.set(0,-Math.PI/2,0);hinge.rotation.x=Math.PI;strap.rotation.z=0}}
function returnPhone(){restoreHeldPhone();if(phonePhase==='returning')return;phonePhase='returning';phoneTimeline(()=>{stowPhone();leave()}).to(hinge.rotation,{x:Math.PI,duration:.31}).to(handset.position,{x:home.phone.x,y:2.58,z:home.phone.z,duration:.48}).to(handset.rotation,{x:0,y:-Math.PI/2,z:0,duration:.44},'<').to(handset.position,{y:home.phone.y,duration:.36});runPhone()}
function resumePhone(){mode='简历';resetFlight();focus=current='phone';document.body.dataset.mode='phone';handset.position.set(0,2.32,3);handset.rotation.set(0,0,-.035);phonePhase='open';bookReturn=false;document.body.classList.add('phoneview');paintPhone();pose()}
function phoneCamera(a){if(mode==='相机'&&phonePhase==='open'){followShootingPhone();return}
 handset.updateWorldMatrix(true,true);
 const wide=phonePhase==='lifting'||phonePhase==='returning';
 const corners=[];for(const part of [handset,hinge]){
  for(const x of [-.33,.33])for(const y of (part===hinge?[0,.93]:[-.48,.48]))for(const z of [-.10,.15])corners.push(part.localToWorld(V(x,y,z)))
 }
 const bounds=new THREE.Box3().setFromPoints(corners),center=bounds.getCenter(V(0,0,0)),size=bounds.getSize(V(0,0,0));
 const dist=Math.max(size.y*1.10,size.x*1.15/camera.aspect)/(2*Math.tan(camera.fov*Math.PI/360))+size.z*.5;
 target.lerp(center,a);camera.position.lerp(center.clone().add(V(0,0,wide?Math.max(2.7,dist):dist)),a)
}
function phoneHit(ray){if(ignoreTap){ignoreTap=false;return}const h=ray.intersectObject(handset,true)[0];if(!h)return;if(phonePhase==='closed'){unfoldPhone();return}if(phonePhase!=='open')return;let k=h.object.userData.control;if(k==='screen'){if(mode!=='简历'){tapApp(h.uv);return}let y=(1-h.uv.y)*680,i=lcd.userData.rows.findIndex(([a,b])=>y>=a&&y<=b);if(i>=0){choice=i;phoneEnter()}}else if(k){const key=h.object.parent.userData.control?h.object.parent:h.object;if(!motion)gsap.fromTo(key.position,{z:.124},{z:.131,duration:.12});operate(k)}}
function phoneGestures(canvas){canvas.addEventListener('pointerdown',e=>{ignoreTap=false;swipeY=focus==='phone'&&e.isPrimary?e.clientY:null});canvas.addEventListener('pointerup',e=>{if(focus!=='phone'||swipeY===null)return;let d=e.clientY-swipeY;swipeY=null;if(mode==='贪吃蛇'&&phonePhase==='open'&&Math.abs(d)>26){ignoreTap=true;operate(d>0?'down':'up');return}if(d<-32&&phonePhase==='closed'){ignoreTap=true;unfoldPhone()}else if(d>48&&phonePhase==='open'){ignoreTap=true;returnPhone()}});document.addEventListener('keydown',e=>{if(focus!=='phone'||e.ctrlKey||e.metaKey||e.altKey)return;
 const steerKey=mode==='贪吃蛇'&&({w:'up',a:'left',s:'down',d:'right'})[e.key.toLowerCase()];
 if(steerKey){e.preventDefault();operate(steerKey);return}
 if(!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Enter','Backspace'].includes(e.key))return;e.preventDefault();if(phonePhase==='closed')unfoldPhone();else operate(({ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down',Enter:'ok',Backspace:'back'})[e.key])})}

try{init()}catch(err){console.warn(err);renderer=null;document.querySelector('#fallback').hidden=false}
setupPins();
const welcome=document.getElementById('arrival'),enter=document.getElementById('enterArchive');
enter.textContent='进入作品集 →';enter.disabled=false;
welcome.addEventListener('cancel',event=>event.preventDefault());
enter.onclick=()=>{welcome.close();opened=true;pose();document.getElementById('firstBear').focus()};
