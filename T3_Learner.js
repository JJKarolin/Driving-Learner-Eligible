console.log("\n" + "Learner Eligibility for Driving Licence \n");
const Gearless = 16;
const Motor = 18;
const commercial = 20;

console.log("Gearless Two-Wheelers Minimum age : " + Gearless + " Years Old;");
console.log("Regular Two-Wheelers Minimum age : " + Motor + " Years Old; ");
console.log("Commercial Vehicles Minimum age : " + commercial + " Years Old; \n");

const Mehar = 25;
const Sunil = 19;
const Richu = 17;
console.log("Meahar : " + Mehar + " Years Old; " + "Sunil : " + Sunil + " Years Old; " + "Richu : " + Richu + " Years Old; \n")
if(Mehar >= Gearless && Mehar >= Motor && Mehar >= commercial)
{
    console.log("Mehar is eligible learning for Gearless Two-Wheelers,Regular Two-Wheelers and Commercial Vehicles; \n");
}
else if(Mehar >= Gearless && Mehar >= Motor)
{
    console.log("Mehar is eligible learning for Gearless Two-Wheelers,Regular Two-Wheelers; \n");
}
else if(Mehar >= Gearless && Mehar >= commercial)
{
    console.log("Mehar is eligible learning for Gearless Two-Wheelers,Commercial Vehicles; \n");
}
else if(Mehar >= Motor && Mehar >= commercial)
{
    console.log("Mehar is eligible learning for Regular Two-Wheelers,Commercial Vehicles; \n");
}
else if(Mehar >= Gearless)
{
    console.log("Mehar is eligible learning for Gearless Two-Wheelers; \n");
}
else if(Mehar >= Motor)
{
    console.log("Mehar is eligible learning for Regular Two-Wheelers; \n");
}
else if(Mehar >= commercial)
{
    console.log("Mehar is eligible learning for Commercial Vehicles; \n");
}

//  Sunil
if(Sunil >= Gearless && Sunil >= Motor && Sunil >= commercial)
{
    console.log("Sunil is eligible learning for Gearless Two-Wheelers,Regular Two-Wheelers and Commercial Vehicles; \n");
}
else if(Sunil >= Gearless && Sunil >= Motor)
{
    console.log("Sunil is eligible learning for Gearless Two-Wheelers,Regular Two-Wheelers; \n");
}
else if(Sunil >= Gearless && Sunil >= commercial)
{
    console.log("Sunil is eligible learning for Gearless Two-Wheelers,Commercial Vehicles; \n");
}
else if(Sunil >= Motor && Sunil >= commercial)
{
    console.log("Sunil is eligible learning for Regular Two-Wheelers,Commercial Vehicles; \n");
}
else if(Sunil >= Gearless)
{
    console.log("Sunil is eligible learning for Gearless Two-Wheelers; \n");
}
else if(Sunil >= Motor)
{
    console.log("Sunil is eligible learning for Regular Two-Wheelers; \n");
}
else if(Sunil >= commercial)
{
    console.log("Sunil is eligible learning for Commercial Vehicles; \n");
}

// Richu 
if(Richu >= Gearless && Richu >= Motor && Richu >= commercial)
{
    console.log("Richu is eligible learning for Gearless Two-Wheelers,Regular Two-Wheelers and Commercial Vehicles; \n");
}
else if(Richu >= Gearless && Richu >= Motor)
{
    console.log("Richu is eligible learning for Gearless Two-Wheelers,Regular Two-Wheelers; \n");
}
else if(Richu >= Gearless && Richu >= commercial)
{
    console.log("Richu is eligible learning for Gearless Two-Wheelers,Commercial Vehicles; \n");
}
else if(Richu >= Motor && Richu >= commercial)
{
    console.log("Richu is eligible learning for Regular Two-Wheelers,Commercial Vehicles; \n");
}
else if(Richu >= Gearless)
{
    console.log("Richu is eligible learning for Gearless Two-Wheelers; \n");
}
else if(Richu >= Motor)
{
    console.log("Richu is eligible learning for Regular Two-Wheelers; \n");
}
else if(Richu >= commercial)
{
    console.log("Richu is eligible learning for Commercial Vehicles; \n");
}

