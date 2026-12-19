<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\PharmaDivision;
use App\Models\PharmaSpeciality;
use App\Models\PharmaProductCategory;
use App\Models\PharmaProduct;
use App\Models\PharmaZone;
use App\Models\PharmaRegion;
use App\Models\PharmaArea;
use App\Models\PharmaTerritory;
use App\Models\PharmaDoctor;
use App\Models\PharmaChemist;
use App\Models\Company;

class PharmaSeeder extends Seeder
{
    public function run(): void
    {
        $company = Company::first();
        $companyId = $company ? $company->id : 1;

        // 1. Divisions
        $divCardio = PharmaDivision::firstOrCreate(['name' => 'Cardio-Diabetic Division'], ['company_id' => $companyId, 'code' => 'DIV-CD']);
        $divGeneral = PharmaDivision::firstOrCreate(['name' => 'General Therapeutics'], ['company_id' => $companyId, 'code' => 'DIV-GEN']);
        $divGastro = PharmaDivision::firstOrCreate(['name' => 'Gastro & Critical Care'], ['company_id' => $companyId, 'code' => 'DIV-GCC']);

        // 2. Specialities
        $spCardio = PharmaSpeciality::firstOrCreate(['name' => 'Cardiologist'], ['code' => 'CARDIO']);
        $spDiab = PharmaSpeciality::firstOrCreate(['name' => 'Diabetologist'], ['code' => 'DIAB']);
        $spPhys = PharmaSpeciality::firstOrCreate(['name' => 'Consulting Physician'], ['code' => 'PHYS']);
        $spGastro = PharmaSpeciality::firstOrCreate(['name' => 'Gastroenterologist'], ['code' => 'GASTRO']);
        $spGP = PharmaSpeciality::firstOrCreate(['name' => 'General Practitioner'], ['code' => 'GP']);

        // 3. Product Categories
        $catTab = PharmaProductCategory::firstOrCreate(['name' => 'Tablets & Capsules'], ['code' => 'TAB']);
        $catSyr = PharmaProductCategory::firstOrCreate(['name' => 'Syrups & Suspensions'], ['code' => 'SYR']);
        $catInj = PharmaProductCategory::firstOrCreate(['name' => 'Injectables'], ['code' => 'INJ']);

        // 4. Products
        PharmaProduct::firstOrCreate(
            ['brand_name' => 'Cardio-50'],
            [
                'name' => 'Cardio-50',
                'company_id' => $companyId,
                'division_id' => $divCardio->id,
                'category_id' => $catTab->id,
                'composition' => 'Atenolol 50mg + Chlorthalidone 12.5mg',
                'pack_size' => '10x10 Strip',
                'mrp' => 145.00,
                'pts' => 95.00,
                'ptr' => 110.00,
                'is_active' => true,
            ]
        );

        PharmaProduct::firstOrCreate(
            ['brand_name' => 'Glyco-Met SR'],
            [
                'name' => 'Glyco-Met SR',
                'company_id' => $companyId,
                'division_id' => $divCardio->id,
                'category_id' => $catTab->id,
                'composition' => 'Metformin SR 500mg',
                'pack_size' => '10x15 Blister',
                'mrp' => 88.00,
                'pts' => 58.00,
                'ptr' => 67.00,
                'is_active' => true,
            ]
        );

        PharmaProduct::firstOrCreate(
            ['brand_name' => 'Pan-DSR'],
            [
                'name' => 'Pan-DSR',
                'company_id' => $companyId,
                'division_id' => $divGastro->id,
                'category_id' => $catTab->id,
                'composition' => 'Pantoprazole 40mg + Domperidone 30mg',
                'pack_size' => '10x10 Alu-Alu',
                'mrp' => 165.00,
                'pts' => 105.00,
                'ptr' => 122.00,
                'is_active' => true,
            ]
        );

        PharmaProduct::firstOrCreate(
            ['brand_name' => 'Cefi-O 200'],
            [
                'name' => 'Cefi-O 200',
                'company_id' => $companyId,
                'division_id' => $divGeneral->id,
                'category_id' => $catTab->id,
                'composition' => 'Cefixime 200mg + Ofloxacin 200mg',
                'pack_size' => '10x10 Strip',
                'mrp' => 240.00,
                'pts' => 155.00,
                'ptr' => 180.00,
                'is_active' => true,
            ]
        );

        // 5. Hierarchy: Zone -> Region -> Area -> Territory
        $zoneWest = PharmaZone::firstOrCreate(['name' => 'West Zone'], ['company_id' => $companyId, 'code' => 'ZONE-W']);
        $regMaha = PharmaRegion::firstOrCreate(['name' => 'Maharashtra Region'], ['company_id' => $companyId, 'zone_id' => $zoneWest->id, 'code' => 'REG-MAHA']);
        $areaMum = PharmaArea::firstOrCreate(['name' => 'Mumbai Metropolitan Area'], ['company_id' => $companyId, 'region_id' => $regMaha->id, 'code' => 'AREA-MUM']);

        $terSouth = PharmaTerritory::firstOrCreate(
            ['name' => 'South Mumbai'],
            ['company_id' => $companyId, 'area_id' => $areaMum->id, 'code' => 'TER-MUM-S', 'description' => 'Colaba to Marine Lines']
        );

        $terWest = PharmaTerritory::firstOrCreate(
            ['name' => 'Andheri West'],
            ['company_id' => $companyId, 'area_id' => $areaMum->id, 'code' => 'TER-MUM-AW', 'description' => 'Andheri West to Lokhandwala']
        );

        // 6. Doctors (HCPs)
        PharmaDoctor::firstOrCreate(
            ['name' => 'Arun Sharma', 'territory_id' => $terSouth->id],
            [
                'company_id' => $companyId,
                'qualification' => 'MBBS, MD (Cardiology)',
                'speciality_id' => $spCardio->id,
                'category' => 'A',
                'hospital_name' => 'Apollo Medical Centre, Colaba',
                'phone' => '9820123456',
                'email' => 'dr.arunsharma@example.com',
                'address' => 'Suite 401, Apollo Centre, Colaba, Mumbai',
                'visit_frequency' => 2,
            ]
        );

        PharmaDoctor::firstOrCreate(
            ['name' => 'Neha Patel', 'territory_id' => $terSouth->id],
            [
                'company_id' => $companyId,
                'qualification' => 'MBBS, DNB (Endocrinology)',
                'speciality_id' => $spDiab->id,
                'category' => 'A',
                'hospital_name' => 'Fortis Specialty Clinic',
                'phone' => '9820987654',
                'email' => 'dr.nehapatel@example.com',
                'address' => 'Churchgate Chambers, Mumbai',
                'visit_frequency' => 2,
            ]
        );

        PharmaDoctor::firstOrCreate(
            ['name' => 'Rajesh Verma', 'territory_id' => $terWest->id],
            [
                'company_id' => $companyId,
                'qualification' => 'MBBS, DNB (Medicine)',
                'speciality_id' => $spPhys->id,
                'category' => 'B',
                'hospital_name' => 'Verma Medicare, Lokhandwala',
                'phone' => '9833445566',
                'email' => 'dr.rverma@example.com',
                'address' => 'Opp. Celebration Club, Andheri West',
                'visit_frequency' => 1,
            ]
        );

        // 7. Chemists & Stockists
        PharmaChemist::firstOrCreate(
            ['name' => 'Noble Chemist & Druggist', 'territory_id' => $terSouth->id],
            [
                'company_id' => $companyId,
                'contact_person' => 'Dinesh Mehta',
                'type' => 'stockist',
                'drug_license_no' => 'MH-MZ-20B-112233',
                'gst_no' => '27AAECN1234F1Z1',
                'phone' => '9820556677',
                'email' => 'noble.chemist@example.com',
                'address' => 'Princess Street, Mumbai',
                'credit_limit' => 500000.00,
            ]
        );

        PharmaChemist::firstOrCreate(
            ['name' => 'Wellness Forever Pharmacy', 'territory_id' => $terWest->id],
            [
                'company_id' => $companyId,
                'contact_person' => 'Sunil Gupta',
                'type' => 'retail_chemist',
                'drug_license_no' => 'MH-MZ-20B-998877',
                'gst_no' => '27BBDCN5678F1Z2',
                'phone' => '9833112233',
                'address' => 'Main Market, Andheri West',
                'credit_limit' => 150000.00,
            ]
        );
    }
}
