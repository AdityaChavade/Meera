
const express = require("express");
const router = express.Router();

const Patient = require("../models/patient");
const Doctor = require("../models/doctor");

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

async function getPatient(req, res) {
    if (!req.user) {
        req.flash("danger", "Please log in as a patient to search for doctors.");
        res.redirect("/auth/login");
        return null;
    }

    const patient = await Patient.findById(req.user._id);
    if (!patient) {
        req.flash("danger", "Please log in as a patient to search for doctors.");
        res.redirect("/auth/login");
        return null;
    }

    return patient;
}

function cityPattern(city) {
    const normalizedCity = city.trim();
    return new RegExp(escapeRegex(normalizedCity), "i");
}


router.get("/", async (req, res) => {
    try {
        const patient = await getPatient(req, res);
        if (!patient) return;
        res.render("searchpages/city", { patient });
    } catch (e) {
        req.flash("error", "Error loading the page. Please try again.");
        res.redirect("/");
    }
});


router.get("/doctor", async (req, res) => {
    try {
        const location = typeof req.query.location === "string" ? req.query.location.trim() : "";
        if (!location) {
            req.flash("error", "Enter a city to search for doctors.");
            return res.redirect("/city");
        }

        const patient = await getPatient(req, res);
        if (!patient) return;

        const doctors = await Doctor.find({ location: cityPattern(location) });

        if (doctors.length < 1) {
          
            req.flash("error", `Sorry, no doctors were found in ${location}.`);
            res.redirect("/city");
        } else {
         
            const successMsg = `Successfully found ${doctors.length} doctor(s) in ${location}.`;
            res.render("searchpages/doctorpage", { doctors, patient, success: successMsg, error: null });
        }
    } catch (e) {
        req.flash("error", "An unexpected error occurred during the search.");
        res.redirect("/city");
    }
});


router.post("/:CityName/specialization", async (req, res) => {
    try {
        const CityName = req.params.CityName.trim();
        const expert = typeof req.body.specialization === "string" ? req.body.specialization.trim() : "";
        if (!expert) {
            req.flash("error", "Select a specialization to continue.");
            return res.redirect(`/city/doctor?location=${encodeURIComponent(CityName)}`);
        }

        const patient = await getPatient(req, res);
        if (!patient) return;
        
        const doctors = await Doctor.find({
            location: cityPattern(CityName),
            specialization: new RegExp(`^${escapeRegex(expert)}$`, "i")
        });

        if (doctors.length < 1) {
          
            req.flash("error", `No doctors with specialization '${expert}' found in ${CityName}.`);
            res.redirect(`/city/doctor?location=${encodeURIComponent(CityName)}`);
        } else {
            
            const successMsg = `Successfully found ${doctors.length} ${expert} doctor(s) in ${CityName}.`;
            res.render("searchpages/doctorpage", { doctors, patient, success: successMsg, error: null });
        }
    } catch (e) {
        req.flash("error", "An unexpected error occurred during the specialized search.");
        res.redirect("/city");
    }
});


router.get("/doctor/:doctorId", async (req, res) => {
    try {
        const patient = await getPatient(req, res);
        if (!patient) return;

        const doctor = await Doctor.findById(req.params.doctorId);
        if (!doctor) {
            req.flash("error", "Doctor not found.");
            return res.redirect("/city");
        }
        res.render("searchpages/doctordetail", { doctor, patient });
    } catch (e) {
        req.flash("error", "Could not retrieve doctor details.");
        res.redirect("/city");
    }
});

module.exports = router;
