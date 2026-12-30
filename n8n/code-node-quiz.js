// ============================================================
// Nœud "Code in JavaScript" (n8n), mode : Run Once for All Items
// Gemini (ou une autre IA) renvoie du JSON ; ce code l'injecte dans
// un template HTML fixe : même style à chaque fois, 0 token de design.
// Pour personnaliser : modifie seulement le bloc CONFIG ci-dessous.
// ============================================================

const CONFIG = {
  lang: 'fr',                  // 'fr', 'en' ou 'es' : langue de l'interface du quiz
  prenom: '',                  // '' = pas de prénom affiché
  accueil: '',                 // '' = phrase par défaut de la langue choisie
  mascotteNom: 'Shana',
  // Mascotte en miniature (256 px, ~9 Ko), déjà encodée : rien à ajouter
  mascotte: 'data:image/webp;base64,UklGRkAkAABXRUJQVlA4IDQkAABwjwCdASoAAQABPm00lkekIyIhJ9SqUIANiWNZqvZRGiHa1iL9F38DFge+hEyZ/6+a73+f8GLD6ECIkK+QzW8aHvl7tc5f+lXwAcn9hvuyLk72jd5F7rPv3TL7no//rvqAc8/zT+bd6e/7Hvym9O2m+3+2h/df3fjl+ody38V+g/T3vd4AXtbzZn3jgv3y+3f83uxvUP1TfsA/NLytvDRoAfy7+7/sP/g/hm/zv229IX1p7Bn7C9cb0bmMWRBEadVvbY+tblD3wZM1OJiDpGjIPUnCQ2bTuSJvKZhTBkZkfkLeJydlwuxdZmlsBGeC9Z2NjCb+u/THGAEiJhSHRbUmUE8bEna6L7RvppCkLrOrj8SJiGhsYW8z2IThfKxginBx+bdS8ZhXPX7b3iUpLpNpZX8d2hyWKzxIzrypFm3BHdhdqhGbsfE9/jO/YVrOOJL1RGaR6IIBBBFvuSBigjnUfgRQPr/5rzNHLi3nxbhXjDyXpcJREnCMdy4cz0FaVNLGWnVZsRb1OGmYDhgkNk5TN7cP+4syZ4U0pu/07f+przmPR5MEHVo788E/Tiqp3f1YYklw4Dz86Prphkmeac4Hq/EGkR++dw+dGwmVoHHDB3mCLvQuTd2Rl5XKjJ5XDtuEEqvhVsUtYDap54XMVdocOnz4dqP0l70U0p/ppzJBoSFKrQVwncMy+eBqLVD+JE+BbXWFOSV+J2JGJBEg7c2foSAXPd6SjDxQRWA4RqR+6RDsqeyk2R2p8DGUFv7FqU4bz/6qI9BFXPs+DHhdpbYCQxz/ql8qiIvZBLYGnjYbY8kn4f6OcDDoW46sqOe/stGLncJw+ZVEmcl2y8xnw+FI15Gska2wHZdEMP4iQCTf93mWLxAF/x+UUaXTQ5ahrcnkbewGEn2Xn+ks1zBA/v7PdQVeLgD218yiawzUNhes9E9pGxuttAWIWJeHZSAF4oqvVKznObd2bzqoBmQT1Si1tnRYym1TNc8SuWBA71eIttALE3UeWDFpwaEdyg1ElTau4HIV8Q/LPcZYLWM96twTN+8f0IbhR1q5CsW5FDXW/WQBbCyQIanCwPUO4NX8vykiWIWf1/ltC7373qtzhA7HFM04TnwHOMU/tgdfK9jnCYy3tpLxtyrnzahDqROQGO85nNJByKxOKDLgasG8Pky11DasyadxC5/g3iAKiy3rzuYn6aXriREthISKcKCysyjHRiV+LJXhxkwlW7Xoi9tuXxg0WJ3TnNQruXjz5SZ/GOoBsdylViXdumxYQ2Pez33pID7D87vfgszOwpl9cAY9WkGTZn3o2Pi1L4dHEHK9guGv2C6HkRq0aM5g/IH2Ot7DpU63W2h+O4RvtZlo6P/ztRBdXS2YLSnO4UMU9JgomnG5FFKG5KV4rRnC+N69Kt5Jf+NuVlZ/Q9jJO++rddjESH+1BIpENV0T12OGLjU/aEdSHjfR/t2TsigUFsvtixbnrzU/+UlCvOM/E3fmmASepV1xZtMxe/ca1cojR3EzzSeGjSUojkFoRdiM00nlegKtIloAAP79vIgauaJTUACLnK+usoch2PUM+iWtCvRTH0gA+yhHt0pn5hrT2BpCtEo+ZV2I2CgehZAxQ61DZjOZYogCn9yBqxwc1a7AO9E1f7um5VGPE7kIBOz6Nc4+Kgi4NB6VfBHfJ35nsjY9+gEnIQseVf6KYGuwbN7aZhDLVjxO5ZSF0VfbHw508tbYGJkekDdFQ2QClP+LLyvcpUVfsWeWY9QLbs/1DHgzQXuWgwHE4sG85pP/3wR+rqP022E9GOUme7tuo4ZPPojKAnIONTNTo0qRF3sXmsS15ryWVCrqq/dKij/P4bMse1wN4VMOiRoezVsTKR878knXWUrc1WwQpl4v5zRKas51hXoFZ7zRqx3m3zpD2tp0ZT2qpGELo5Czi+y2NBQP9mLgsbiOG0t7vYcB1Lbahrc10BB4EUDw1bo/43d10Ww+4FX4tehibBXnOdclkpBDfe85F+ciamxWj4pMefudgO0aUuyr1lyRNbP7op6fXPcw/e/zqX8vw8dwtXMsCv8FpXrB01x4U38OxuOS6xpHux/vmbkYsS9zemoqZ1obX8r+kxs3jrA0zSepEzlOozBxQWnTHpUACeUXS23H1aMNSZP6vtEze3As/o9EhNteszMXmHigMXpuTytf5kic3ymxVr+IdJyGCgt/8KKQ8XGL6Fq1B5sL3VAgEdmdibWQt5Ut1qA/NRcnkd1hgZzuO2TT/lgm8CN5fXWMFwRfras2yrSTPU1OxFEv6CP4APQ/Qdop6hyVXwVxc/EnRqIKClYSi6M5h+iJV/mZI/FUSjMXkYxmlTlFuzdkcvKTs5b5wXNAnp9UJg7f7nk+C+JnMZkqME06lCgshGJbM3P54YPAxIfwsKuuVoeHQtd3mu71764zoorR6JMMzUASUEcJynh2Cu6uPoY04uc5woQF6xVZt08/t8fN031RzHd0I2Fj+tidK+EkrZkOdu3vNg5SHvVchNl+qEko+z1zX0TUdTSUiWwOug7gvkR590fNl/0ROrSEiu6S2WCyL0hTkcMjKh6Z4hYQcmDT2wn+VWcezAXkZ5zKliQommWVn50pXlEycqPzwzxdYiVNxXat8hRIHApeaOv5lxF4r5AbaQUGUeNw66tILIXApEcVTo9H+TuWRXtvHoGNopzmGLZxWpgc6Cv2DSOKmUWDtwsjs5sbbMrbv5BwGiJsh9MCEyZ4UV6gg+6Oo361faUBgHgOQWY44JWz1tzGKXwvY/X/6gR+eUS9lWy1pZUtsjtZoRCJXSwg+mQoU+N/opR32HLNVfEGy0pz0rwiY4bhpvMhMwUhYEUHhyoVOwHWoYN+72ZgZCZfukW+l9KJAlNn4lMCne/gHLNyeDpAorMS4ti5YQrM/gulMcZMFCYgRBQEvzr8121J0ra7LKCg8EFhrQb0i2dDUbyo51TP4iTpSMXIwusWiCQj2+npHpkR3kvUDsJ6NhX889da7HVGbtCyCdHaY+bK7zHhbjRezrRaARSVI00An2v+HwxHyz34GQp5rOriPX/HNAZOPzZHFx95g0Bgjcgfys4VhGfElcB8s44OStGggfAKQS0QWjZABxkLKrozLL9a/S+WqKsrPuwNceQSdGaCMlCGd0qMebj0ibT19bAWB3FnUbmUFaHeQNCIGT00/COkTOodk1KZ3ArVka5Op0hQeVK/4wAEdZrem4lP4RSTuNC8bb2okvuohoiJD+5f+mRVwi5kvcDYkDZfEMGVi93uzlI8iMucfytPQuj496ej8qAg15OHXNywqhrksC1y/KaJwKiCLatmtAevePoQxZGYypwdnm+VMRAYy1+ICzLXFrXFDNhT8tgaUrNDxzbKhkjH40xBHI+Ix/C1SNfFb9igXqMzrXObqJ90KYuUElq6rjXC97NA7kvuR1SLSej9oayU4YmU0jjDqAh1ef1fuZGdEKQ9bE8Iidd15DgmjMDSCgrKtCZQrYgEC0qUEQOZQ29rBVlMJBZZQ35PsXsELZtqJwY/rskDtydsMrNbvPd8vo+jwEmSK7AS+3CF35E18Dleq583QdCBBdcn70G4itYXovi5jbv7Nr0NMfTPDY7zlGP2YBkS4sRbeLSeE7JCV4YpJvOutmMb9ScukP2iZOd6FG2ZWZBx/J6ybppL8ttg28+z8tGCUMiKaxdMmBLTr3AxgKFvYaBKees2fJ2STY0aeXhD/mB3+n/tJqEUpIXOdK38uuGdLRRue2Xr4zlCMlR9vtJvJvAfJwIflzkhJwcY4AVlP+F1PSXpboNlA6d458r8VDrIIJdpivGckDPr7flCyrjorRkxFpwtvLyQSO9PDApXjJywfwcvucj87yvOXsT80sKqU7CasdJYcneDhx4mMnegSXktKQ8IFep9wguZoISHLTCDyHnNAYoxwnSWhuMH+HFcli8wqMdjAav1hxddFbct6QYYimzGIstC8KG2ueUVglqwce2zFdUc94BrnvOQBT/0jSaDwMFzOlm/kW+wZx8bg4QeaDzJUitdvVBwf1dKOrx1XKXXJmGwpS9miWICyD0+zS1LUF0y4CtHL5VRwgImvU5zvD55qqFydWil2G9KS5O3h7IZB2sTUUU+Km2quz0NozAqoiHTobNUmF+c9pZVVQNH3CcwIQ5MiqOCE8r51T4L76EiIUWspViv+t8kNT774EcYkdn8JzWGRYw/MZEmTSDmv/hvPo1Bw4Ot9l3AEVmmDHXP5z7qfN+B7KXKRyS6z+bPrTmi3EbiXHcNkZoEI23CeBonOh0Q4sLUAxZbpkzWrCcCHhifTDRLuzlyXoq27OVzZkjwJZFJ2tqjI6SNoGJ8Hnt8Lk8SCkueg1UACWypOF9qCndVINLmQI26plRTXQTiBkPl/MK/qpzMD8iZDbBjPhz4kXGhq4TWJoYrFqI/rW2Mm2iNF9vkR6Kc0JWihtXE/L+6AJwaB0yqa5Y7ypj/4CsmUHn7JwdpkuQiaz4qelmJLn8dPxNPpgmgsya7O1fzR53nN370X7UqRU9rj5L4+2DpYQ8GrGlbSZ/HcG4eoZV/sUd1OHsfIifKeK0MYvPvp7Ilg28s7mGXMDKkKYVfDH4RH+sdbSuN1ovwzXfCw1WPww3NrtNsU9Zwt+ogeydsqgPrWUBpiZGjH0vgNndf6+RbO9AI+hs8k8K5aDr8r7lGNWHt2K2J5huZI9888YdheuBbrLKcfR6JicoJVA0v0qCmNp8TExccf9v8Iqqb+nvPpR5mld+Ct09MOtSdkIQhQXkr/SwVkF5Tf1tJepVrTi1K3DKIUYftDh/ssM3pf4nqV9aRkz9hgLSPKcJTnc9hvM7yvXt99X7vFpE6Ol9ynv7YlsT+192nWL/UHOi+C6+PcxK/lO/CdquSIF5P0w+ShSG+w0siwdvSPeA8Ccle/s1hpbUIFYq7YJQQIW6fqM4WNvNPp/N7fiZzU3HItnx8BNx50gEP3aLikJAKrdoRXDNSbPIfGYYLAtRco2qu/ZF+lRttw4/rkyZ44shyDE4EiDGC2GG2vi5E342Sz6LOgjOqhcY+ksvWNTnl7PmBt4R+l4wxBeIJD4j/vEqfIn3UJFg4pQUXQKoinpeQ8qM0EhrKcgXlyTyseWdEDM40qAyV+7TxiLi3SwrTuFgJ2voc4d0npIPXW6Gw3KM0LryfHx8o+uJ8JHr2++wlEZkEFG8xPPt5r3qah1uqAJrW/Dvjh4Z9Rr5c+cEhIpbHoZqgfRrAAPMxVqHhl/DCIEBRx0lcT8n2N7SVlUm9jCcHMMra0gKhCCKhrM6nyLAICqiAkIjTTG+fizXFqOGaY4lfUVHqBdZCBkp0RkHQObsp+3OsVG7iTJZZ9sFAzggJih7Iss7JpZPFxVsGLJgt+3miExBT1vtJ93FVB1nqv5zFgmYPJav310u0ZXvJVrdjCEwMxpNDgbb9qQZLzIvTmkLQvHTe2kLte5Xo+NgSgX7vU7xWaANfjWuVtoNzFfFxkbvVGh3XoAVB8ADi/opFHeXL1V84i2Mz2DDDH9D47MrFO4mVECrzt1VUuKvk0Mc8X+ec0zhs5axOPOojERjyS8ggK8rqTh9fkmx/Jdo+ZY5AKUNxrun8m4tBEA79R96j5DV/Y/T9E+v39vjdrHrKTNqYIMsHRMVlfpmgQS2N7RNqCNkzZ5iqdLJd3tLgdbf/50utlw/EkdRwDtUguU8K87a9OjoroKXNv58puEl6HquwqDYaowRr+NR7FdY4TYfBqegVwBJoGlhhPr72l4/odvqaP1q2h/4+3btLJUXw7uJ3VfWtFxaLQu3mjSn+sl2Euxs1r0xxbCmHq6RsXRdcdr7tgKw4+iDk5xy8miqpuuFoutC1OtQtaR7UNILCJYYUlF8rXASmn3Ohcl/fQI6DWp0IwKOcWY9VzrefXqXmIGybrGSx3h4Xgg0jLDHu1my/xV3cTTfn6rNeiZtWnyqSaKetozcqIqMe6tF2T54uOXqKq6wWwWNGL+lTAvlhTXMrPDHXAjaSZULCzcw5BI3U/ylbPJXXY6oVAPILO7qrb9qAqZo3LfoThgOP/xkAP6fHFmSciDsW4+wBonfXR/aCCcUTPhm2sTVbVJRifaTFJa+Csxb4CpwjizJHBRyrhTn745suLYeN6owHmRMY7isd9AlYDwapBR/b7wTWOWtX5Qf1RB9JhTRlnKHpYi6zxpvvsj8PBXT2zDrApHYQyxEvu6OtYpabAVZlfOqL6SHaaEpPHyJMrgMfFfAIa4iMMe6zLmF5tBHHtEtnmD4WEZSdW3HrIunLdrA6nEat9pd1BMRlhuiHWjI1dHY0lrJ9RQWOVus1YXjQp9/Odcq2jQzpGTEmDv/xH71rFyvjr3UtfIJr7eqwxtm2OLWEERNTbcd4D3qjoXuPrcIUYZBBp18z0IC01fqHl/GQt0eZoT83J8xOutgybcY9+ZAgUhrmLsBo8y04TaCbA43KdMrDYy9iAi2Vc4gL67biAPN/7CLr5edYt2H0bIBLbGtNdqWC3BMxEigMnx9kaB6ambZ5Ey7WYlvdrWiXvPF0tbSgBEz5TaxycJa3G93N61Acg+LYuZDmxIZWgqgPPSeADHnVcxaDhX+VbeTeAQYc0EscIZmeNaRynUoJVbcneoe1HUzxM7xztxm0wStUfRlDXI0qJbuwcrHO7QPeUS6OMdmIRDKSdwLz2fqO+FBOmkbmWYtVA5/UcZoISn9c0x48RSmai3OvgNkY0c+j6Sx6b0/qkoknSyKDQG7oehxiDpZhnWcjEMWM55L/GTMGnu20MA0IitjD+AjqWIe7c7Nm0sgQvncxp6uh7V5L4nYn6ryx/VbQnHS9AV7hZV1/y9BT14S+kgNyJmoWbwXyJAGdo6DRQzRLMosKPzDzPY8Q9jFI9CVOA0YFCsXVX11bFALXampD1/yy1n+7aevipJzMyOh9Yjw3RhEIlBLOtwAJb6mJJ4fFzVbNFgwHxl2Ih7RuIYi6zdzQwn8TdfuoZvXvYV7HuitgVY0pHI/ynMOSqqkyUzjKjor4v1kCvzvgm0/hpk71ESNip+QOP6/yPzydMiYaJdOabCL8B9qjOAn/UBVODW5HK56A8ira721QrTDtdOEsk/0inqjhHfPmBvUximBXQP2ng6T0L1n0gQTNtbPh0e+AoCuMqN0Obe6r4ZYLQhSRUdL1vcZ/9KwnXLYqvAR40zG+vY0Kg6ac7IZczg8R6U2fehtIovzE9hE7RqrXczu/+aOpiI2fDxkrABY6toYevbI0NitSMl6Rezfx1oIg3Fks7MJYgtfb0V4n5oXBDNqEdOpkUulFEFgW6GiGVb65eTYPiQR0xSWfZupMyfUnvloortYIKWatC5/nxTSjyqgxhTsQyvywFHsAPz29i6X/WKeTo75Ff3qIPpajx/l96zyjo5UsxbFMnZFMk/riGuvB6CRuY2PRTnjoPMK07cLh+dc9UgzjBCeam8Z1TPHzr1Zk/9lhz8aCmQPBgcQCc7m6WbGSCQKm9qEB0wLaZEthWoujSdjUAQ5dDWGnMBs2bRZ0y/RMjT02NWpmj0rCggWyH7q59QIHenJ0QtWLEsUl/81R3/f79CkKKKC85p0db0Q5JURiNloG/xrnv8/G2ZEFqHWOz2iIRqsgamO+2V8NAsYhooDRUo5koKL4PP7gUMENc+a7RIa6yOJJSNvGqcttJDUCo4iRdMTvHW3Vr3+gyvK9LkKzzRX9klDU2oozgy9Vy96Tq59oRwBnP1k6XDDh41J76RnuYf1rm1eMzpezwq5Ih+Ewe0FpiVue2NOQ05yAKeX3xYIHmyP5Qn0UKa3CG56q/9Ngrvt4FsmBnj43bncvmXeK/ALik5p3exOfdYO1c7AbZOxYva+hwrNf4wRAsLC87i2lQA0IFIdN0yBXn7iaqTteETxMyiszJT2AowVRmieCB52eEJG6i7xvxLM5W2yc9dHCvzyPET1hzt4GnALD/RHLMtkfbcChQyXBPm9gbmDWU1vie2Vy9fQCxhzk+x/duZYDEeqQuy++GO+yN7ASOP7BXmJA+xS8QY54dBJudj+1afLyDI0GbNEuU7KTnZqshoUSFreleutWORETd1NG4LnwMrTJxnYjIR9JRBJucND1YFfpjVi33T5Lo4BTQYgZmdZk1Rueo3k1otzueBt+49rXW6t4iFc6wsqUvdH2gMeF6q9JHNZ5AOxZ2gkW0WKAjrhC4GcXn0+39jnnJ23hFL+sSYaBAKaMhktIJtbEaXiWtYIXsMzZ0fWbh2eRJALTV0jxCLa+euiG08YZPFbTHsiWfZToThqeKq5vkQTGvz6P91ypoxVHMJeNw+0ag+E4bqbIm0llwzpsvII01lp3s1Gasoag7NiaquAvkGDQBw3TFg+WDYIgT52Hgn4q4ivqmnZtL5POsaCtjrPPAARwkRZ2LXBfUfbcCGtPzBs8BdaxDcVkwSrfHgEm9xh6oJnVi8fY39tPoUECLFmZkd23B+d8pHNu0ed9iFuO/1vo+R+HfMPU9tshePBj02nWioVjMEsaT2viO0bpq1zk7+P6/RG2AiqjZTAv+2YnLUyZIXufUmLf+dQPG0hWFN/dj9h4Q9qGgnjPQCVuX+NoTnUO2SFYum3ukPAbAkcgZ0cRGtZ9pRDqouqRxsJm3lMoHHPeP9V70SAN6MCKio4LOK/pc7/PgJJ0Fkgupf0pUiigGUK3zt0wNt7jUdRPYlF+MTnWq4PnCMEJnlxA3Msepfb0wiWx5r6bN3KDYYw1AsRVLUFe1a8gUh3uK9wsp2HKbhkBiGrQtJEyMj60hfryQw5IyHaJIL+y+gfB+NSTWVoSwc+Sh6CXQ/89XNx7QqozvGEhoVU2IUiiKbEG/1Lo6e60mYMZc3yKrBAdSmZE87Yyka7qI3CRVWHuGHcPuxeMMH2jQ1KhHFZG4fI/CokdpW2xndPUdVEERa68bBejAVvD/oh/1K6tsmLAykVwi/zVQuPyLDveH4zC4JdEo829pyuFq1bdTpVtlvpTY4Jtg6wx2BAW5vcPHKdorh4ibPS70+5SpTFPz6D26cna8M7dHh5uyZjODFehsl+l3sHEBYIs2zzWXDAGrNj2yA5VvHXVXOyKXracYSK7ydGjT+7IkLCwhuBSdjUgK02SiGjVUAg+4mLk8LAKzdebFA0jkOCF/+isiOzcqRPa6ALAIwzXocwdg1Hlnbf0pVzRSfLi6kYEuKiVf50yjbtEBf8OGfSFwVhbAlUVpkKJJ1V0ii/BiIa6JQJ0l/XayGITWmNyxziWVzej6HdWaaIe7NClnf0fDVtLMK6BDnFmRusiYw8yt5hgJ8kAxhs7l/Fum9GsocUHt/HB4Kt5IleSoV3tXLSlOYU7whU0EO62o06/LQfRe61fai8UrNYtdjnZpi3XJtXGZemin8qMHHrjDMmqaEl3cYPyx698MuMhkCmj53evki2fUTG5hX+IM9hYpixaaBH7cWzdk8by3Wc7tjivBRtFnys1Wzrajt8CCKnpWaVDUP5jKdBPB48nMb66G0arX6m0JrRf2Mdtv1iB6E9o5w/spnCTLDDcVwl/taqPOArPPGs2H+ONlkLUtzZoTwy0CcAXCoosvm0antZ+ICZz3iTw5Ul9pLYt+Gg+TulEvF/1OahlgB67wqQKxhTrSfGuhbaI9di+w9SzBTXpY1zI7d3nhnFJR9lv9TV5grIMd56oZkP0DBfBdBEx48U7P/5yyVQxH3KylUZkdXJUUYEQuDX6Vt9Jp5R1kscQx4sfPFM2MORsr6O9uBXT9O3b0EeUo0tU+netPQZ3xwFomGiUID/WxGqDKB1CPDbEq7vDpcoP5q+AJvUDyHCnS/I03EJZvU/4iGI7hRIaFmt9WNx5cZk5ns5kJ3B0Olt/taONINXPN0SOjjuOSgLnXRzMTOUOgbEziS4v3rTfMNsg+10SldIWmu/Yy+/Gc8UPe0dC2H+rxteUmYfA1njzO7DzafeKWK9IM8AxmhnYud4HP/1LV0mxoRgpUPS46SZkYHCkyLZIKwO+UyN2zCZl2lSDSTrw3Z4QNSmArAp8h/6fTykPjtIhjJhlpXB0ORT3kiM2+tXfmgz78nOZnO2eXAG4JQ5dzWPZl5VxVFtDM5F1t0VN2xnuGjYbBsd5lTW8L2vHeoiWSGB1d4s6rU7RO9OwZWXNuqjAXZRqYi/CqUHSSSXmcEmU3TGAPX7I2Hq+jznFGWEkz68VTAcLjf5upsoK1EwYMLQJymP3Gri1j+7VsG0ZEO3xYSsx7UvUwURNC5I/tsNyq/f3EJnluE6428PEFybF/xr2E2aOyuT/hlaQeAIKHbiefrtjFmXkWVedkTkdmkjE0vmCWcO5V/O5ThjdYeyLdApM/NPaY3aaLz5AtMTrLoxLTFi6ROvTLBebPInPHMIZtSq6f4WPOjlu7S06XOx5xb+14ai7iC1pCrcs69OThBCo4WQrSlD/SW8k4EKrQNyV3ZeJb7J/kDSmGyTeq1B8k2gs43ml6m1RpN8h0yCTFXER2VTmEDWd5cdDytYdzstELgXLKL8y9toJXzSITZa64Ew3QyCIIsyUpMPZ15Yenr1YHFwUnSXJxAQ8a/+U5llgVaR5Fdo5HbQFPh0jBachn8zBMu9jQbg0nxYgx+74Raqj2Ef7ZRASdcRtHLNxQ+p+J344brFuDbKi8kaELnwZPFgYfByfKkRS0QOc7q/yGJXhajhSHBI+y8/RKNuXz0tVorsf3nQp9laHNEgzM6ekMBFB1ZL7ZsGDLF2mctr7vReKbeKR2vMOh2vY+fWdwm952+J54U7XWHk6Tjs8ZUYkh41PXOtPG7iFjb+EYPBkFDenWRlDBoiIbRAiub5O2WpdvSQiuOP+DY/b650exfR/gD9EsiUr1Ed4QwlrJL5EBifEJ89w8Uis/qauCwm4r6Uynk/uLhW0Pnm67cv6ltEWHqzZ7RW6OodWtikcLFNup2jexTpd4wZohXskE83IJgWal+1ojLLvqYrxtzwM9GaK+CYzQXtgRXhHd69nka7xME3ejIvDlE2ziXhd92sQ37ApTsRcnoEqOLl+TIHkflYi4GRWjK1TUYASfjR9rtrm7z4vFOPFhCOBc2Nu0K6pOBoo2OrmhRuGIOq30jzlyVYXCjWcWbaBA4xjeDZiEp4TucZdhcV1nS2fCpIGSoeqq15WxfySgva1Kp7mVhoS7j2QXiI+Sq0p1QesXHvQYhQsSWYB13rK3+dTKFEQu73NPZ3Ki17bnDRiGn9pDgmbb4aio41yGJ/0cUtCqZncMWcqXqVqluNMeGRdh21AuaLIlNBk0Lt+rUz28dC3xWmqzQvf8Hz1WD/AlTbk8GoMdLy5F5S2huhGzTHjruKcplQ5hiHf5+TpaDdvctJQCKjFs6HG/8NPyihbrIJ9/nSWwYUIXBsem1DLjDaMPGm5I88Qc6xuJmOml9DxgHcbNVTCYqpz74VAgHVwj7YvannmwAiNRT+hdDPkXqxg7zdmAutvJlht6/xYotYCfduAAQc3ml96yZckjeBXbVtq7Lwsx3vuRId/oDo47r65PeD+MBjOB28ZDkb2T9/8kOjU7qTzcCxiCISZeKRVzjhV2Az12f+4V08QHv1myz8fFG/BB7ceNXK7WIWW8RE+iIvLPIXBPC46m8mBXkKZA5gVxRyMA5pd+45uQ0cZsYTHz7IZf5od0p1CeyGok+KcvmEZleEVgS50IM9zWMriHQV2k5gHosXHdvrosyhbXIJk898eggllx1lujk85xZ2wAwkemGFKqGXvq2Cn7M2hG5D0swvLn2HYKMxV1iKR8c+F6WwSsS2v2wWVYmzdeiqzBTzBk4qCQ+UMfF4yx1lFS26aOfVcjCP3oA9uyXF/Hn7aimNIwr0cwtaA7lIb24jALw89CDPo/tLxtoS3AQ573krEeQThDi3Nmn/X3TJpnzx24Np2dg96pLg+8GK9FgucKGqelumYypzT7a1+xSSquTz4CON8s7RTQb2pNcyH86zbpfNTTaj39WG8Ao/mv59Bspv1LYEZB2w/j2t1bfp9x+ED7nRksTRwX7MaKn5wMGfLb3DqNmK0l95VhfHZ06IPEfFf9LCfCXphYM4KZlqZwQUFB9WUkEJfEBO9LACSi1lzsETwDFHhAVKi14eIgZwOQy7HHrMeW3LfAQzwhkwjPwAZpNmSf8TKST+8sl72dg9ppt8nhz/vxQovTm/MG930WnUR6RJ+acpg3EZ5X+Ma2LkciIcSgNXpJc9I2o9rID6YnMkAUAb+NkAAnXhh6CGbI2IRBupA5UdnM4zLGiKQADl9kpq/07hl0t+IEbuOjv2nXEOsgDqeZGqH1WYBJDv3xHBFAOWCgdVAdjxLePiN6pcaqVrQeAAA',
  voix: { vitesse: 1.05, hauteur: 1.05 },   // lecture à voix haute (🔊)
  couleurs: { carte: '#FFF7FB', bordure: '#FFC9DC', texte: '#5A3B5C', titre: '#B04A78' }
};

// ---------- Fabrique du quiz : texte de l'IA + CONFIG  ->  { html, filename } ----------
function buildQuiz(raw, CONFIG, over) {
  // Nettoyage du texte de l'IA : plus d'astérisques Markdown, ni de drapeaux (Windows les affiche en lettres)
  const clean = s => String(s == null ? '' : s).replace(/\*\*|__|`/g, '').replace(/(^|\s)\*(\S[^*]*?)\*(?=\s|[.,;:!?]|$)/g, '$1$2').replace(/\s+/g, ' ').trim();

  // ---------- Langue : fr / en / es ----------
  const UI = {
    fr: { html: 'fr', vlang: 'fr-FR', welcome: 'On y va !', tip: 'Astuce', tipOf: n => 'Astuce de ' + n,
      q1: 'Question ', q2: ' sur ', next: 'Suivant ➜', last: 'Voir mon score 🏆',
      bravos: ['Bravo !', 'Super !', 'Bien joué !', 'Tu as trouvé !'], ok: 'Bravo ! 🎉', ko: 'Presque… 💪',
      koSay: 'Pas grave, on apprend ! Regarde la bonne réponse.', again: 'Recommencer', oops: 'Oups, un petit souci ! ',
      restartSay: 'On recommence !', listen: 'Écouter', voice: '🔊 Voix : ', voiceTest: 'Bonjour, je suis la voix du quiz.',
      edge: '💡 Pour une voix plus naturelle, ouvre ce quiz dans Microsoft Edge.',
      top: n => 'Bravo ! ' + (n ? n + ', tu' : 'Tu') + ' as tout compris !', mid: n => 'Bien joué ! ' + (n ? n + ', tu' : 'Tu') + ' progresses.',
      low: 'Courage ! On relit la leçon et on réessaie.', review: 'Révision', myQuiz: 'Mon quiz',
      err: { empty: "Rien à lire : colle d'abord la réponse de l'IA.", color: 'Couleur invalide dans CONFIG : ',
        nojson: "Pas de JSON dans la réponse de l'IA :\n", badjson: 'JSON invalide : ',
        answer: n => 'Question ' + n + " : 'reponse' doit être identique à l'un des 'choix'.", none: "Aucune question reçue de l'IA." } },
    en: { html: 'en', vlang: 'en-US', welcome: "Let's go!", tip: 'Tip', tipOf: n => 'Tip from ' + n,
      q1: 'Question ', q2: ' of ', next: 'Next ➜', last: 'See my score 🏆',
      bravos: ['Great!', 'Super!', 'Well done!', 'You found it!'], ok: 'Great job! 🎉', ko: 'Almost… 💪',
      koSay: "No worries, we're learning! Look at the right answer.", again: 'Try again', oops: 'Oops, something went wrong! ',
      restartSay: "Let's start again!", listen: 'Listen', voice: '🔊 Voice: ', voiceTest: "Hello, I'm the quiz voice.",
      edge: '💡 For a more natural voice, open this quiz in Microsoft Edge.',
      top: n => 'Well done! ' + (n ? n + ', you' : 'You') + ' got it all!', mid: n => 'Nice job! ' + (n ? n + ', you' : 'You') + (n ? "'re" : " are") + ' improving.',
      low: "Keep going! Let's read the lesson again and retry.", review: 'Review', myQuiz: 'My quiz',
      err: { empty: 'Nothing to read: paste the AI reply first.', color: 'Invalid color in CONFIG: ',
        nojson: 'No JSON found in the AI reply:\n', badjson: 'Invalid JSON: ',
        answer: n => 'Question ' + n + ": 'reponse' must be identical to one of the 'choix'.", none: 'No question received from the AI.' } },
    es: { html: 'es', vlang: 'es-ES', welcome: '¡Vamos!', tip: 'Consejo', tipOf: n => 'Consejo de ' + n,
      q1: 'Pregunta ', q2: ' de ', next: 'Siguiente ➜', last: 'Ver mi resultado 🏆',
      bravos: ['¡Muy bien!', '¡Genial!', '¡Bien hecho!', '¡Lo encontraste!'], ok: '¡Muy bien! 🎉', ko: 'Casi… 💪',
      koSay: '¡No pasa nada, estamos aprendiendo! Mira la respuesta correcta.', again: 'Repetir', oops: '¡Ups, algo salió mal! ',
      restartSay: '¡Empezamos de nuevo!', listen: 'Escuchar', voice: '🔊 Voz: ', voiceTest: 'Hola, soy la voz del quiz.',
      edge: '💡 Para una voz más natural, abre este quiz en Microsoft Edge.',
      top: n => '¡Muy bien! ' + (n ? n + ', ¡lo' : '¡Lo') + ' entendiste todo!', mid: n => '¡Buen trabajo! ' + (n ? n + ', vas' : 'Vas') + ' mejorando.',
      low: '¡Ánimo! Leemos la lección otra vez y lo intentamos de nuevo.', review: 'Repaso', myQuiz: 'Mi quiz',
      err: { empty: 'No hay nada que leer: pega primero la respuesta de la IA.', color: 'Color inválido en CONFIG: ',
        nojson: 'No hay JSON en la respuesta de la IA:\n', badjson: 'JSON inválido: ',
        answer: n => 'Pregunta ' + n + ": 'reponse' debe ser idéntica a una de las 'choix'.", none: 'No se recibió ninguna pregunta de la IA.' } }
  };
  const LANG = UI[CONFIG.lang] ? CONFIG.lang : 'fr';
  const L = UI[LANG];
  const emoFor = m => {
    m = String(m || '');
    if (/hist/i.test(m)) return '📜';
    if (/g[ée]o/i.test(m)) return '🗺️';
    if (/sci|cien/i.test(m)) return '🔬';
    if (/math|mate|calc/i.test(m)) return '🔢';
    if (/fran|lang|leng|read|lect/i.test(m)) return '📖';
    return '🌸';
  };
  const emo = (e, m) => {
    const s = String(e || '').trim();
    if (!s || /[\u{1F1E6}-\u{1F1FF}]/u.test(s) || s.length > 8 || /[A-Za-z0-9]/.test(s)) return emoFor(m);
    return s;
  };

  raw = String(raw || '').trim();
  if (!raw) throw new Error(L.err.empty);
  for (const c of Object.values(CONFIG.couleurs)) {
    if (!/^#[0-9a-fA-F]{3,8}$/.test(c)) throw new Error(L.err.color + c);
  }
  // ---------- 2) Extraire le JSON (même s'il est entouré de ```json) ----------
  const a = raw.indexOf('{');
  const b = raw.lastIndexOf('}');
  if (a === -1 || b === -1) throw new Error(L.err.nojson + raw.slice(0, 300));
  let d;
  try {
    d = JSON.parse(raw.slice(a, b + 1));
  } catch (e) {
    throw new Error(L.err.badjson + e.message + '\n' + raw.slice(0, 300));
  }

  // Astuce écrite par l'adulte : elle remplace celle de l'IA (facultatif)
  if (over && typeof over.astuce === 'string' && over.astuce.trim()) d.astuce = over.astuce;

  // ---------- 3) Vérifier + mélanger les choix ----------
  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const k = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[k]] = [arr[k], arr[i]];
    }
    return arr;
  }
  const questions = (d.questions || []).map((q, n) => {
    const choix = (q.choix || []).map(clean);
    const rep = clean(q.reponse).toLowerCase();
    const bonne = choix.findIndex(c => c.trim().toLowerCase() === rep);
    if (choix.length < 2 || bonne === -1) {
      throw new Error(L.err.answer(n + 1));
    }
    const tagged = choix.map((c, i) => ({ c, ok: i === bonne }));
    shuffle(tagged);
    return {
      emoji: emo(q.emoji, d.matiere),
      question: clean(q.question),
      choix: tagged.map(t => t.c),
      bonne: tagged.findIndex(t => t.ok),
      explication: clean(q.explication)
    };
  });
  if (!questions.length) throw new Error(L.err.none);

  const data = {
    matiere: clean(d.matiere) || L.review,
    titre: clean(d.titre) || L.myQuiz,
    resume: clean(d.resume),
    astuce: clean(d.astuce),
    cfg: {
      prenom: CONFIG.prenom || '',
      accueil: CONFIG.accueil || L.welcome,
      vitesse: CONFIG.voix.vitesse,
      hauteur: CONFIG.voix.hauteur
    },
    lang: LANG,
    vlang: L.vlang,
    t: {
      tip: CONFIG.guideNom ? L.tipOf(CONFIG.guideNom) : L.tip,
      q1: L.q1, q2: L.q2, next: L.next, last: L.last,
      bravos: (CONFIG.bravos && CONFIG.bravos.length) ? CONFIG.bravos : L.bravos,
      ok: L.ok, ko: L.ko, koSay: L.koSay, again: L.again, oops: L.oops, restartSay: L.restartSay,
      listen: L.listen, voice: L.voice, voiceTest: L.voiceTest, edge: L.edge,
      top: (CONFIG.fin && CONFIG.fin.top) || L.top(CONFIG.prenom || ''),
      mid: (CONFIG.fin && CONFIG.fin.mid) || L.mid(CONFIG.prenom || ''),
      low: (CONFIG.fin && CONFIG.fin.low) || L.low,
      mascot: CONFIG.mascotteNom || ''
    },
    questions
  };

  // ---------- 4) Template HTML (ne change jamais) ----------
  const TEMPLATE = String.raw`<!DOCTYPE html>
  <html lang="__LANG__"><head><meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>__TITLE__</title>
  <style>
  :root{--card:__C_CARD__;--line:__C_LINE__;--ink:__C_INK__;--title:__C_TITLE__}
  *{box-sizing:border-box}
  body{margin:0;min-height:100vh;font-family:"Trebuchet MS","Segoe UI",system-ui,sans-serif;color:var(--ink);background:linear-gradient(160deg,#FFF0F6,#EAF2FF 60%,#E9E4FF);background-attachment:fixed;font-size:18px;line-height:1.5}
  .wrap{max-width:640px;margin:0 auto;padding:52px 14px 40px;position:relative;z-index:1}
  .defs{position:absolute;width:0;height:0;overflow:hidden}
  .card{position:relative;background:#fff;border:3px solid var(--line);border-radius:22px;padding:18px 20px;margin-bottom:16px;box-shadow:0 8px 24px rgba(176,74,120,.10)}
  .hero{display:flex;gap:16px;align-items:center;background:var(--card)}
  .shana{flex:0 0 auto;width:104px;height:104px;border-radius:50%;overflow:hidden;border:4px solid var(--line);background:#FFF0F6}
  .shana img{width:100%;height:100%;object-fit:cover;display:block;transform:scale(1.25)}
  .tag{display:inline-block;background:#FFD9E8;color:#B04A78;font-weight:700;font-size:14px;border-radius:999px;padding:3px 12px}
  h1{margin:6px 0 4px;color:var(--title);font-size:26px;line-height:1.2}
  .bubble{position:relative;background:#fff;border:3px solid var(--line);border-radius:16px;padding:6px 12px;margin-top:8px;font-weight:700;color:var(--title);font-size:16px}
  .bubble:before{content:"";position:absolute;left:-14px;top:12px;border:7px solid transparent;border-right-color:var(--line)}
  .resume{border-left:8px solid #F5A3C7;background:var(--card)}
  .astuce{background:#FFF6D6;border-color:#FFE09A;color:#5E4006}
  .astuce b{display:block;margin-bottom:4px}
  .spk{display:inline-flex;align-items:center;justify-content:center;flex:0 0 auto;width:42px;height:42px;border-radius:50%;border:3px solid var(--line);background:#fff;font-size:20px;cursor:pointer;padding:0;margin-left:8px;vertical-align:middle;color:var(--ink)}
  .spk:hover,.spk:focus-visible{border-color:#F5A3C7;outline:none}
  .qhead{display:flex;align-items:flex-start;gap:8px}
  .qhead h2{flex:1}
  .voixbox{text-align:center;font-size:15px;margin-top:10px}
  .voixbox select{font:inherit;font-size:15px;color:var(--ink);background:#fff;border:2px solid var(--line);border-radius:10px;padding:3px 6px;max-width:70%}
  .prog{font-size:15px;font-weight:700;color:#8a6a8c;letter-spacing:1px}
  .qemoji{font-size:56px;text-align:center;margin:6px 0 0}
  h2.q{font-size:22px;color:var(--title);margin:6px 0 10px;line-height:1.3}
  .choice{display:block;width:100%;text-align:left;font:inherit;font-weight:700;font-size:19px;color:var(--ink);background:var(--card);border:3px solid var(--line);border-radius:16px;padding:14px 16px;margin:10px 0;cursor:pointer;transition:transform .1s}
  .choice:hover:not([disabled]),.choice:focus-visible{transform:scale(1.015);border-color:#F5A3C7;outline:none}
  .choice[disabled]{opacity:1;cursor:default}
  .choice.ok{background:#D8F3E6;border-color:#1A7A52;color:#1A5A3E}
  .choice.ko{background:#FFD0E0;border-color:#D0457A;color:#8E2A55}
  .fb{margin-top:12px;padding:12px 14px;border-radius:16px;background:#EAF2FF;border:3px solid #CFE4FF;color:#22426E}
  .fb b{display:block;font-size:20px;margin-bottom:2px}
  .next,.again{display:block;margin:16px auto 2px;font:inherit;font-weight:700;font-size:19px;color:#fff;background:#E0719F;border:0;border-radius:999px;padding:12px 28px;cursor:pointer;box-shadow:0 4px 0 #B04A78}
  .next:active,.again:active{transform:translateY(3px);box-shadow:0 1px 0 #B04A78}
  .end{text-align:center}
  .end .shana{width:150px;height:150px;margin:0 auto 8px}
  .score{font-size:44px;font-weight:700;color:var(--title)}
  .bigstars{font-size:32px;margin:4px 0}
  .petal{position:fixed;top:-50px;width:30px;height:30px;opacity:.8;z-index:0;pointer-events:none;animation:fall linear infinite}
  .petal svg{width:100%;height:100%;display:block}
  .deco{position:absolute;pointer-events:none;display:block}
  .d-rainbow{left:-6px;top:-36px;width:100px;height:67px}
  .d-sun{right:-4px;top:-34px;width:68px;height:68px;animation:bob 4s ease-in-out infinite}
  .d-flower{right:12px;bottom:-16px;width:44px;height:44px}
  .d-flower2{right:-8px;top:-18px;width:40px;height:40px;transform:rotate(15deg)}
  .d-spark{left:10px;bottom:-12px;width:30px;height:30px}
  .deco-row{display:flex;justify-content:center;align-items:flex-end;gap:4px;margin:6px 0 0}
  .deco-row .deco{position:static;width:58px;height:58px;animation:none}
  .deco-row .d-rainbow{width:96px;height:64px}
  @keyframes bob{50%{transform:translateY(-5px)}}
  @keyframes fall{to{transform:translateY(110vh) rotate(360deg)}}
  .pop{position:absolute;font-size:22px;pointer-events:none;animation:pop .9s ease-out forwards}
  @keyframes pop{0%{opacity:1;transform:translate(0,0) scale(.6)}100%{opacity:0;transform:translate(var(--dx),-70px) scale(1.3)}}
  @media (prefers-reduced-motion:reduce){.petal,.pop{animation:none;display:none}.deco{animation:none}}
  @media (max-width:420px){.shana{width:84px;height:84px}h1{font-size:22px}}
  </style></head>
  <body>
  <svg class="defs" aria-hidden="true"><defs>
  <symbol id="sun" viewBox="0 0 64 64">
  <g stroke="#F5C75B" stroke-width="3.5" stroke-linecap="round">
  <line x1="51" y1="32" x2="58" y2="32"/><line x1="45.4" y1="45.4" x2="50.4" y2="50.4"/><line x1="32" y1="51" x2="32" y2="58"/><line x1="18.6" y1="45.4" x2="13.6" y2="50.4"/>
  <line x1="13" y1="32" x2="6" y2="32"/><line x1="18.6" y1="18.6" x2="13.6" y2="13.6"/><line x1="32" y1="13" x2="32" y2="6"/><line x1="45.4" y1="18.6" x2="50.4" y2="13.6"/></g>
  <circle cx="32" cy="32" r="14" fill="#FFE48A" stroke="#E9B84E" stroke-width="2"/>
  <ellipse cx="27" cy="30" rx="1.8" ry="2.3" fill="#5A3B5C"/><ellipse cx="37" cy="30" rx="1.8" ry="2.3" fill="#5A3B5C"/>
  <circle cx="23.5" cy="35.5" r="3" fill="#FFB0C6" opacity=".85"/><circle cx="40.5" cy="35.5" r="3" fill="#FFB0C6" opacity=".85"/>
  <path d="M28.5 35 Q32 39 35.5 35" fill="none" stroke="#5A3B5C" stroke-width="1.8" stroke-linecap="round"/>
  </symbol>
  <symbol id="rainbow" viewBox="0 0 96 64">
  <g fill="none" stroke-width="6"><path d="M10 52 A38 38 0 0 1 86 52" stroke="#FF9EBB"/><path d="M16 52 A32 32 0 0 1 80 52" stroke="#FFC999"/><path d="M22 52 A26 26 0 0 1 74 52" stroke="#FFE8A0"/><path d="M28 52 A20 20 0 0 1 68 52" stroke="#BDEBC8"/><path d="M34 52 A14 14 0 0 1 62 52" stroke="#A9D8F5"/></g>
  <g stroke="#C9B6D9" stroke-width="2" fill="#fff"><circle cx="12" cy="54" r="8"/><circle cx="23" cy="51" r="10"/><circle cx="32" cy="55" r="7"/><circle cx="84" cy="54" r="8"/><circle cx="73" cy="51" r="10"/><circle cx="64" cy="55" r="7"/></g>
  <g fill="#fff"><circle cx="12" cy="54" r="8"/><circle cx="23" cy="51" r="10"/><circle cx="32" cy="55" r="7"/><circle cx="84" cy="54" r="8"/><circle cx="73" cy="51" r="10"/><circle cx="64" cy="55" r="7"/></g>
  </symbol>
  <symbol id="flower" viewBox="0 0 64 64">
  <g fill="currentColor" stroke="#C98FA8" stroke-width="1.6"><circle cx="47" cy="32" r="9"/><circle cx="39.5" cy="45" r="9"/><circle cx="24.5" cy="45" r="9"/><circle cx="17" cy="32" r="9"/><circle cx="24.5" cy="19" r="9"/><circle cx="39.5" cy="19" r="9"/></g>
  <circle cx="32" cy="32" r="11" fill="#FFE48A" stroke="#E9B84E" stroke-width="1.6"/>
  <ellipse cx="28.5" cy="30.5" rx="1.4" ry="1.9" fill="#5A3B5C"/><ellipse cx="35.5" cy="30.5" rx="1.4" ry="1.9" fill="#5A3B5C"/>
  <circle cx="25.5" cy="35" r="2.4" fill="#FFB0C6" opacity=".85"/><circle cx="38.5" cy="35" r="2.4" fill="#FFB0C6" opacity=".85"/>
  <path d="M29.5 34 Q32 37 34.5 34" fill="none" stroke="#5A3B5C" stroke-width="1.5" stroke-linecap="round"/>
  </symbol>
  <symbol id="sparkle" viewBox="0 0 64 64"><path d="M32 6 Q34 30 58 32 Q34 34 32 58 Q30 34 6 32 Q30 30 32 6z" fill="#FFE48A" stroke="#F5C75B" stroke-width="2" stroke-linejoin="round"/></symbol>
  </defs></svg>
  <div id="petals"></div>
  <div class="wrap">
    <header class="card hero"><svg class="deco d-rainbow"><use href="#rainbow"/></svg><svg class="deco d-sun"><use href="#sun"/></svg>
      <div class="shana"><img src="__SHANA__" alt="__MASCOTTE__"></div>
      <div><span class="tag" id="tag"></span><h1 id="title"></h1><div class="bubble" id="bubble"></div></div>
    </header>
    <div class="card resume" id="resume"><svg class="deco d-flower" style="color:#FFB6D0"><use href="#flower"/></svg></div>
    <div class="card astuce" id="astuce"><svg class="deco d-spark"><use href="#sparkle"/></svg><svg class="deco d-flower2" style="color:#CDB8FF"><use href="#flower"/></svg></div>
    <div id="quiz"></div>
    <div class="deco-row" id="foot"></div>
    <div class="voixbox" id="voixbox"></div>
  </div>
  <script>
  var D = __DATA__;
  var st = {i:0, score:0, locked:false};
  var GOOD = D.t.bravos;
  var TTS=('speechSynthesis' in window)&&(typeof SpeechSynthesisUtterance!=='undefined');
  function frVoices(){var re=new RegExp('^'+D.lang,'i');return speechSynthesis.getVoices().filter(function(v){return re.test(v.lang);});}
  function vscore(v){var n=v.name.toLowerCase(),s=0;if(/natural|neural|online/.test(n))s+=100;if(/eloise|aria|jenny|sonia|elvira|dalia|camila/.test(n))s+=20;if(v.lang===D.vlang)s+=5;return s;}
  function pickVoice(){
    var vs=frVoices();if(!vs.length){return null;}
    var saved='';try{saved=localStorage.getItem('quizVoix')||'';}catch(e){}
    for(var k=0;k<vs.length;k++){if(vs[k].name===saved){return vs[k];}}
    vs.sort(function(a,b){return vscore(b)-vscore(a);});
    return vs[0];
  }
  function speak(t){
    if(!TTS){return;}
    speechSynthesis.cancel();
    var u=new SpeechSynthesisUtterance(t);
    var v=pickVoice();
    if(v){u.voice=v;u.lang=v.lang;}else{u.lang=D.vlang;}
    u.rate=D.cfg.vitesse;u.pitch=D.cfg.hauteur;
    speechSynthesis.speak(u);
  }
  function spkBtn(t){
    if(!TTS){return document.createTextNode('');}
    var b=el('button','spk','🔊');b.type='button';b.title=D.t.listen;b.setAttribute('aria-label',D.t.listen);
    b.onclick=function(e){e.stopPropagation();speak(t);};
    return b;
  }
  function buildVoices(){
    var box=document.getElementById('voixbox');
    if(!TTS||!box){return;}
    var vs=frVoices();box.innerHTML='';
    if(!vs.length){return;}
    var cur=pickVoice();
  var nat=vs.some(function(v){return /natural|neural|online/i.test(v.name);});
    box.appendChild(el('span',null,D.t.voice));
    var sel=document.createElement('select');
    vs.sort(function(a,b){return vscore(b)-vscore(a);}).forEach(function(v){
      var o=document.createElement('option');o.value=v.name;o.textContent=v.name;
      if(cur&&cur.name===v.name){o.selected=true;}
      sel.appendChild(o);
    });
    sel.onchange=function(){try{localStorage.setItem('quizVoix',sel.value);}catch(e){}speak(D.t.voiceTest);};
    box.appendChild(sel);
  if(!nat&&navigator.userAgent.indexOf('Edg/')===-1){var h=el('div',null,D.t.edge);h.style.marginTop='6px';box.appendChild(h);}
  }
  if(TTS){speechSynthesis.onvoiceschanged=buildVoices;}
  function deco(cls,id,color){return '<svg class="deco '+cls+'"'+(color?' style="color:'+color+'"':'')+'><use href="#'+id+'"/></svg>';}
  function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e;}
  function say(t){document.getElementById('bubble').textContent=t;}
  function stars(){var s='';for(var k=0;k<D.questions.length;k++){s+=(k<st.i?'⭐':'☆');}return s;}
  function burst(host){
    var f=['✨','⭐','💖','🌸'];
    for(var k=0;k<8;k++){
      var p=el('span','pop',f[k%f.length]);
      p.style.left=(20+Math.random()*60)+'%';p.style.top='40%';
      p.style.setProperty('--dx',(Math.random()*80-40)+'px');
      host.appendChild(p);
      (function(x){setTimeout(function(){x.remove();},1000);})(p);
    }
  }
  function init(){
    document.getElementById('tag').textContent='✨ '+D.matiere;
    document.getElementById('title').textContent=D.titre;
    say(D.cfg.accueil);
    buildVoices();setTimeout(buildVoices,800);
    var r=document.getElementById('resume');
    if(D.resume){r.insertBefore(document.createTextNode(D.resume),r.firstChild);r.appendChild(spkBtn(D.resume));}else{r.style.display='none';}
    var a=document.getElementById('astuce');
    if(D.astuce){a.appendChild(el('b',null,'💡 '+D.t.tip));a.appendChild(el('span',null,D.astuce));a.appendChild(spkBtn(D.astuce));}else{a.style.display='none';}
    document.getElementById('foot').innerHTML=deco('','flower','#FFB6D0')+deco('','sun')+deco('d-rainbow','rainbow')+deco('','sun')+deco('','flower','#CDB8FF');
    var pe=document.getElementById('petals');
    var kinds=[['flower','#FFB6D0'],['sparkle',''],['flower','#CDB8FF'],['flower','#FFD59A'],['sparkle',''],['flower','#B8E3F5']];
    for(var k=0;k<9;k++){
      var kd=kinds[k%kinds.length];
      var s=el('span','petal');
      s.innerHTML='<svg'+(kd[1]?' style="color:'+kd[1]+'"':'')+'><use href="#'+kd[0]+'"/></svg>';
      s.style.left=(k*11+Math.random()*6)+'%';
      s.style.animationDuration=(12+Math.random()*10)+'s';
      s.style.animationDelay=(-Math.random()*12)+'s';
      pe.appendChild(s);
    }
    render();
  }
  function render(){
    var box=document.getElementById('quiz');box.innerHTML='';st.locked=false;
    try{
      if(st.i>=D.questions.length){finish(box);return;}
      var q=D.questions[st.i];
      var card=el('div','card');
      card.insertAdjacentHTML('beforeend',deco('d-flower2','flower','#FFB6D0'));
      card.appendChild(el('div','prog',D.t.q1+(st.i+1)+D.t.q2+D.questions.length+'  '+stars()));
      card.appendChild(el('div','qemoji',q.emoji));
      var head=el('div','qhead');head.appendChild(el('h2','q',q.question));
      head.appendChild(spkBtn(q.question+'. '+q.choix.join('. ')));
      card.appendChild(head);
      var fb=el('div','fb');fb.style.display='none';
      var next=el('button','next',st.i+1<D.questions.length?D.t.next:D.t.last);
      next.type='button';next.style.display='none';
      next.onclick=function(){st.i++;render();window.scrollTo(0,0);};
      var btns=[];
      q.choix.forEach(function(c,k){
        var b=el('button','choice');b.type='button';b.textContent=c;
        b.onclick=function(){answer(k,q,btns,fb,next,card);};
        btns.push(b);card.appendChild(b);
      });
      card.appendChild(fb);card.appendChild(next);
      box.appendChild(card);
    }catch(e){
      var c2=el('div','card',D.t.oops);
      var rb=el('button','again',D.t.again);rb.type='button';rb.onclick=restart;
      c2.appendChild(rb);box.appendChild(c2);
    }
  }
  function answer(k,q,btns,fb,next,card){
    if(st.locked){return;}
    st.locked=true;
    var good=(k===q.bonne);
    btns.forEach(function(b,n){
      b.disabled=true;
      if(n===q.bonne){b.classList.add('ok');b.textContent='✓ '+b.textContent;}
      else if(n===k){b.classList.add('ko');b.textContent='✗ '+b.textContent;}
    });
    fb.innerHTML='';
    if(good){
      st.score++;
      fb.appendChild(el('b',null,D.t.ok));
      say(GOOD[Math.floor(Math.random()*GOOD.length)]);
      burst(card);
    }else{
      fb.appendChild(el('b',null,D.t.ko));
      say(D.t.koSay);
    }
    if(q.explication){fb.appendChild(el('span',null,q.explication));fb.appendChild(spkBtn(q.explication));}
    fb.style.display='block';next.style.display='block';
  }
  function finish(box){
    var n=D.questions.length,s=st.score,card=el('div','card end');
    var sh=el('div','shana');var im=document.createElement('img');im.src=document.querySelector('.shana img').src;im.alt=D.t.mascot;sh.appendChild(im);
    var top=el('div','deco-row');top.innerHTML=deco('','flower','#FFB6D0')+deco('d-rainbow','rainbow')+deco('','sun')+deco('','flower','#CDB8FF');
    card.appendChild(top);card.appendChild(sh);
    card.appendChild(el('div','score',s+' / '+n));
    var bs='';for(var k=0;k<n;k++){bs+=(k<s?'⭐':'☆');}
    card.appendChild(el('div','bigstars',bs));
    var msg;
    if(s>=n*0.8){msg=D.t.top;}
    else if(s>=n*0.5){msg=D.t.mid;}
    else{msg=D.t.low;}
    card.appendChild(el('p',null,msg));
    var rb=el('button','again',D.t.again+' 🔁');rb.type='button';rb.onclick=restart;
    card.appendChild(rb);box.appendChild(card);
    say(msg);
  }
  function restart(){st.i=0;st.score=0;say(D.t.restartSay);render();window.scrollTo(0,0);}
  init();
  __SCRIPT_END__
  </body></html>`;

  // ---------- 5) Remplir le template ----------
  function esc(s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  const json = JSON.stringify(data).replace(/</g, '\\u003c');
  const html = TEMPLATE
    .replace('__SCRIPT_END__', () => '</' + 'script>')
    .replace('__LANG__', () => L.html)
    .replace('__TITLE__', () => esc(data.titre))
    .replace('__SHANA__', () => CONFIG.mascotte)
    .replace('__MASCOTTE__', () => esc(CONFIG.mascotteNom))
    .replace('__C_CARD__', () => CONFIG.couleurs.carte)
    .replace('__C_LINE__', () => CONFIG.couleurs.bordure)
    .replace('__C_INK__', () => CONFIG.couleurs.texte)
    .replace('__C_TITLE__', () => CONFIG.couleurs.titre)
    .replace('__DATA__', () => json);

  const slug = data.titre.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'quiz';
    return { html: html, filename: 'quiz-' + slug + '.html' };
}

// ---------- Récupérer le texte renvoyé par Gemini, puis fabriquer le quiz ----------
const j = $input.first().json;
function getText(j) {
  if (typeof j.text === 'string') return j.text;
  if (typeof j.output === 'string') return j.output;
  const c = j.content || (j.candidates && j.candidates[0] && j.candidates[0].content);
  if (c && c.parts) return c.parts.map(p => p.text || '').join('');
  throw new Error('Texte de Gemini introuvable. Clés reçues : ' + Object.keys(j).join(', '));
}
return [{ json: buildQuiz(getText(j), CONFIG) }];
