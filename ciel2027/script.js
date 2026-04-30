
                //GET REQUEST
                document.addEventListener('DOMContentLoaded',function(){
                    var req;
                    req = new XMLHttpRequest();
                    req.open("GET", 'http://192.168.1.224/ciel2027/api/etudiants',true);
                    req.send();

                    req.onload=function(){
                        var json=JSON.parse(req.responseText);
                        var html = "";
                        //loop and display data
                        json.forEach(function(val) {
                            html += "<tr>";
                            html += "<td>" + "<a href=http://192.168.1.224/ciel2027/update_etudiant.html?id=>" + val['nom'] + "</a>" + "</td>";
                            html += "<td>" + val['prenom'] + "</td>";
                            html += "<td>" + val['email'] + "</td>";
                            html += "</tr>";
                        });
                            //append in tbody
                        document.getElementById('tableau').innerHTML=html;
                    };
                });